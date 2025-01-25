
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
       
},
email:{
    type: String,
    required: [true, 'Please provide a name'],
    unique: true,
    trim: true,
    match:[/^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/, 'Please provide a valid email']

},
password: {
    type: String,
    required: [true, 'Please provide a password'],
    
},
photo:{
    type: String,
    default: "no-photo.jpg",

},
bio:{
    type: String,
    default: "I am a new user",
},
role:{
    type: String,
    enum: ["user", "admin","creator"],
    default: "user",
},
isVerified:{
    type: Boolean,
    default: false,
},
} , {timestamps: true, minimize: true}
);

// hash password before saving
UserSchema.pre("save", async function(next){
    if(!this.isModified("password")){
       return next();
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword;
    next();
});
const User = mongoose.model("User", UserSchema);

export default User;