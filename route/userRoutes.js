const express = require("express");
const { signup, login, uploadFile, getAllFile } = require("../controller/userController");
const auth = require("../Middleware/authenticateJWT");
const multer = require("multer");
const path = require("path");


const router = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // save in /uploads folder
    //   cb(null, path.join(__dirname, "../uploads"));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

// Optional file filter: allow only jpg/png
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    cb(null, true);
  } else {
    cb(new Error("Only .jpeg, .jpg, and .png files are allowed!"));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // max 2 MB
  fileFilter,
});



router.post('/user-signup',signup);
router.post('/user-login',login);

router.post('/user-upload-image',auth,upload.single("image"),uploadFile);
router.get('/get-all-uploaded-file',auth,getAllFile)
module.exports = router;