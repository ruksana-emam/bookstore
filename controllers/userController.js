//ensure all fields are filled
//check if existing user with same email id
//save
//if any  error occurs inform the client--res status

const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken"); //common js moduling system

//named export
exports.registerUser = async (req, res) => {
  //mongodb communication is asynchronous
  //named export--used when you want to export multiple things from a file.

  let userName = req.body.userName;
  let email = req.body.email;
  let password = req.body.password;

  try {
    if (userName && email && password) {
      //both conditions should be satisfied--continue operations
      let existingUser = await userModel.findOne({ email: email });
      if (existingUser) {
        res
          .status(409)
          .json({ message: "user with this emailid already exists" });
      } else {
        let newUser = new userModel({ userName, password, email });
        await newUser.save(); //mongoose statement --save to save in mongodb
        res.status(201).json(newUser); //201 used ---created
      }
    } else {
      res.status(400).json({ message: "Please fill the fields" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    let email = req.body.email;
    let password = req.body.password;
    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      //login  logic
      if (existingUser.password == password) {
        let payload = {
          email: existingUser.email,
          userType: existingUser.userType,
          userName: existingUser.userName,
        };

        let token = await jwt.sign(payload, process.env.jwtSecret);

        res.status(200).json({
          message: "Login successfull",
          token: token,
          user: existingUser,
        });
      } else {
        res.status(401).json({ message: "Password is incorrect" });
      }
    } else {
      res.status(404).json({ message: "There is no user with this email id" });
    }
  } catch (error) {
    res.status(500).json({ message: "Error Occured in Server" });
  }
};

exports.googleLogin = async (req, res) => {
  try {
    let { userName, email, profilePic } = req.body; //
    let existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
      //login logic

      let payload = {
        email: existingUser.email,
        userType: existingUser.userType,
        userName: existingUser.userName,
      };
      let token = await jwt.sign(payload, process.env.jwtSecret);

      res.status(200).json({
        message: "Google Login Success",
        token: token,
        user: existingUser,
      });
    } else {
      //register logic
      let newUser = new userModel({
        userName,
        email,
        profilePic,
        password: "googlePswd",
      }); //dummypw for google login...in real application we generate random pw

      newUser.save();

      let payload = {
        email: newUser.email,
        userType: newUser.userType,
        userName: newUser.userName,
      };
      let token = await jwt.sign(payload, process.env.jwtSecret);

      res.status(201).json({
        message: "successfully registered with google auth",
        token: token,
        user: newUser,
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Error occured in server" });
  }
};

exports.updateProfile = async (req,res) => {
  try {
    let { userName, password, bio } = req.body; //conatins only json content
    let image = req.file.filename; //images are found in files---here only one image--filename used
    console.log(image);

    let { id } = req.params;

    let updatedUser = await userModel.findByIdAndUpdate(
      { _id: id },
      { userName, password, bio, profilePic: image },
      { new: true } //is used to return the updated data
    );

    res.status(200).json({ message: "Successfully updated", updatedUser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};
