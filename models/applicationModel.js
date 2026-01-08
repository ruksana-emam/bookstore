const mongoose = require("mongoose");
const applicationSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
  },
  phoneNo: {
    type: Number,
    require: true,
  },

  qualification: {
    type: String,
    require: true,
  },
  resume: {
    type: String,               //string  bcoz stored in mongodb 
    require: true,
  },
  jobRole: {
    type: String,
    require: true,
  },
  jobId: {
    type: String,
    require: true,
  },
});
const applicationModel = mongoose.model("applications", applicationSchema); //rep of db
module.exports = applicationModel;
