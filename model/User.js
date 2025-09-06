const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },

  password:{
    type:String,
    required:true,
  },
  createdAt:{
    type:Date,
    default:()=> new Date(new Date().getTime()+5.5*60*60*1000),
  },
  updatedAt:{
    type:Date,
    default:null,
  }
}, { timestamps: false });

module.exports = mongoose.model("User", UserSchema);
