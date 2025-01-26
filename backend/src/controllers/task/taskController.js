import asyncHandler from 'express-async-handler';
import TaskModel from '../../models/tasks/TaskModel.js';


export const createTask = asyncHandler(async (req, res) => {
    try {
        // Log req.user to verify it's set properly
        console.log('User in request:', req.user);

        const { title, description, dueDate, priority, status } = req.body;

        // Ensure all required fields are present
        if (!title || title.trim() === "") {
            return res.status(400).json({ message: "Title is required" });
        }

        if (!description || description.trim() === "") {
            return res.status(400).json({ message: "Description is required" });
        }

        // Log the user ID before creating the task
        console.log('Creating task for user:', req.user?._id);

        const task = new TaskModel({
            title,
            description,
            dueDate,
            priority,
            status,
            user: req.user._id,  // Use the user ID from the middleware
        });

        await task.save();  // Save the task to the database
        return res.status(201).json(task);  // Return the created task
    } catch (error) {
        console.error('Error creating task:', error);
        return res.status(500).json({ message: "Server Error" });
    }
});
export const getTasks = asyncHandler(async (req, res) => {
    try {
        const userId= req.user._id;
        if(!userId){
            return res.status(400).json({ message: "User not found" });
        }
        const tasks= await TaskModel.find({user: userId});
        return res.status(200).json({
            length: tasks.length, 
            tasks,
        });
    } catch (error) {
        console.error('Error getting tasks:', error);
        return res.status(500).json({ message: "Server Error" });
        
    }
});
export const getTask = asyncHandler(async (req, res) => {
    try {
        const userId= req.user._id;
        const { id } = req.params;
        if(!id){
            return res.status(400).json({ message: "Please provide task id" });
        }
        const task= await TaskModel.findById(id);
        if(!task){
            return res.status(404).json({ message: "Task not found" });
        }
        if(!task.user.equals(userId)){
            return res.status(403).json({ message: "Not authorized to view this task" });
        }
        return res.status(200).json(task);
    } catch (error) {
        console.error('Error getting task:', error);
        return res.status(500).json({ message: "  Server Error " });
        
    }
}); 
export const updateTask = asyncHandler(async (req, res) => {
    try {
        const userId= req.user._id;
        const { id } = req.params;
        const { title, description, dueDate, priority, status ,completed} = req.body;
        if(!id){
            return res.status(400).json({ message: "Please provide task id" });
        }
        const task= await TaskModel.findById(id);
        if(!task){
            return res.status(404).json({ message: "Task not found" });
        }
        if(!task.user.equals(userId)){
            return res.status(403).json({ message: "Not authorized to update this task" });
        }
        task.title= title || task.title;
        task.description= description || task.description;
        task.dueDate= dueDate || task.dueDate;
        task.priority= priority || task.priority;
        task.status= status || task.status;
        task.completed= completed || task.completed;
        await task.save();
        return res.status(200).json(task);
    } catch (error) {
        console.error('Error updating task:', error);
        return res.status(500).json({ message: "Server Error" });
        
    }

});
export const deleteTask = asyncHandler(async (req, res) => {
    try {
        const userId= req.user._id;
        const { id } = req.params;
        if(!id){
            return res.status(400).json({ message: "Please provide task id" });
        }
        const task= await TaskModel.findById(id);
        if(!task){
            return res.status(404).json({ message: "Task not found" });
        }
        if(!task.user.equals(userId)){
            return res.status(403).json({ message: "Not authorized to delete this task" });
        }
      await TaskModel.findByIdAndDelete(id);
        return res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        console.error('Error deleting task:', error);
        return res.status(500).json({ message: "Server Error" });
        
    }
});
