const UploadedFile = require("../model/UploadedFile");
const User = require("../model/User")


const jwt = require("jsonwebtoken");

exports.signup  = async (req, res )=>{
    try {
        const{name,email,password, confirm_password}=req.body;
        if(!name || !email  || !password || !confirm_password){
            return res.status(400).json({
                status_code:400,
                message:"Please Provide All Required Fields"
            })
        }

        if(password !=confirm_password){
            return res.status(400).json({
                status_code:400,
                message:"password and confirm_password should be same"
            })
        }
        const alreadyExistingUser = await User.findOne({
            email:email,
        });
        console.log(alreadyExistingUser)

        if(alreadyExistingUser){
            return res.status(400).json({
                status_code:400,
                message:"User Already Existing with this Email"
            })
        }

        const newUserData = await User({
            name,
            email,
            password,
            // mobile_number : Number(mobile_number),
            // age:Number(age),
        });
        await newUserData.save();

        return res.status(200).json({
            status_code:200,
            message:"saved Successfully",
            newUserData,
        })
        
    } catch (error) {
        return res.status(500).json({
            status_code:500,
            message:"Internal Server Error"
        })
    }
}

exports.login = async (req,res)=>{
    try {
        const {email, password}=req.body;
        if(!email || !password){
            return res.status(400).json({
                status_code:400,
                message:"Please provide email and password"
            })
        }
        const existingUserData = await User.findOne({
            email,
        });


        if(!email){
            return res.status(401).json({
                status_code:401,
                message:"No such email Found"
            })
        };
        if(existingUserData.password != password){
            return res.status(401).json({
                status_code:401,
                message:"Password didnot matched"
            })
        };

        const userData ={
            _id:existingUserData._id,
            email:existingUserData.email,
        }
        // const timeInSeconds= 60*60;


    const token = jwt.sign(
      userData,
      process.env.JWT_SECRET || "mySecretKey", // secret key
      { expiresIn: "1h" } // token expiry
    );

    return res.status(200).json({
      status_code: 200,
      message: "Login successful",
      token, // send token back to client
    //   user: userData,
    });

    } catch (error) {
        console.log("Error in Login",error);
        return res.status(500).json({
            status_code:500,
            message:"Internal Server Error"
        })
    }
}

exports.uploadFile = async(req,res)=>{
    try {
        // console.log("req.user",req.user);
        const {file_name}= req.body;
        if(!file_name){
            return res.status(400).json({
                status_code:400,
                message:"please provide the file name"
            })
        }

            if (!req.file) {
      return res.status(400).json({
        status_code: 400,
        message: "No file uploaded",
      });
    }

    // ✅ File name
    const uploadedFileName = req.file.filename;
    // console.log("line 126",uploadedFileName)

    // saving which user has uploaded the  image
    const uploadedFileData  = await UploadedFile({
        email:req.user.email,
        file:uploadedFileName,
        file_name,
    })

    await uploadedFileData.save();
        
    return res.status(200).json({status_code:200})
    } catch (error) {
         console.log("Error in Uploading",error);
        return res.status(500).json({
            status_code:500,
            message:"Internal Server Error"
        })
    }
}


exports.getAllFile = async (req, res) => {
  try {
    const email = req.user.email;
    const { file_name } = req.query;

    if (file_name) {
      const fileData = await UploadedFile.findOne({
        email,
        file_name,
      }).sort({ createdAt: -1 });

      if (!fileData) {
        return res.status(404).json({
          status_code: 404,
          message: "File not found",
        });
      }

      return res.status(200).json({
        status_code: 200,
        fileUrl: `${req.protocol}://${req.get("host")}/uploads/${fileData.file}`,
      });
    }

    const allFileData = await UploadedFile.find({ email }).sort({ createdAt: -1 });

    const fileUrls = allFileData.map((f) => {
      return `${req.protocol}://${req.get("host")}/uploads/${f.file}`;
    });

    return res.status(200).json({
      status_code: 200,
      fileUrls,
    });
  } catch (error) {
    console.log("Error in Getting All Files", error);
    return res.status(500).json({
      status_code: 500,
      message: "Internal Server Error",
    });
  }
};


