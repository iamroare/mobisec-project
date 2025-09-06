const mongoose = require("mongoose");

const UploadedFile = new mongoose.Schema({

    file_name:{
        type:String,
        default:"",

    },
    file:{
        type:String,
        default:""
    },
    email:{type:String,default:''},
  createdAt:{
    type:Date,
    default:()=> new Date(new Date().getTime()+5.5*60*60*1000),
  },
  updatedAt:{
    type:Date,
    default:null,
  }
}, { timestamps: false });

module.exports = mongoose.model("uploaded-file", UploadedFile);
