const jobModel = require("../models/jobModel");

exports.addJobController = async (req, res) => {
  try {
    let {
      jobTitle,
      jobLocation,
      jobDescription,
      salary,
      experience,
      qualification,
      lastDate,
      publishedDate,
    } = req.body;
    if (
      jobTitle &&
      jobLocation &&
      jobDescription &&
      salary &&
      experience &&
      qualification &&
      lastDate &&
      publishedDate
    ) {
      //proceed to api call
      let newJob = new jobModel({
        jobTitle,
        jobLocation,
        jobDescription,
        salary,
        experience,
        qualification,
        lastDate,
        publishedDate,
      });

      await newJob.save();
      res.status(201).json({ message: "Succesfully added", newJob });
    } else {
      res.status(400).json({ message: "Please fill all the fields" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.getAllJobs = async (req, res) => {
  try {
    let AllJobs = await jobModel.find();
    res.status(200).json(AllJobs);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    let { id } = req.params;
    await jobModel.findByIdAndDelete({ _id: id });
    res.status(200).json({ message: "Successfully deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};
