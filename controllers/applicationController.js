const applicationModel = require("../models/applicationModel");
exports.applyJobController = async (req, res) => {
  try {
    let { name, email, phoneNo, qualification, jobRole, jobId } = req.body;
    let resume = req.file.filename;

    let newApplication = new applicationModel({
      name,
      email,
      phoneNo,
      qualification,
      jobRole,
      jobId,
      resume,
    });
    await newApplication.save();
    res.status(201).json({ message: "successfully applied", newApplication });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.getAllApplications = async (req, res) => {
  try {
    let allApplications = await applicationModel.find();
    res.status(200).json({ message: "Fetched succesfully", allApplications });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};
