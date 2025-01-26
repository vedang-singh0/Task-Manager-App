import express from 'express';
import { createTask, deleteTask, getTask, getTasks, updateTask } from '../controllers/task/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const Router = express.Router();


Router.post("/task/create", protect,createTask);
Router.get("/task", protect,getTasks);
Router.get("/task/:id", protect,getTask);
Router.patch("/task/:id", protect,updateTask);
Router.delete("/task/:id", protect,deleteTask);
export default Router;