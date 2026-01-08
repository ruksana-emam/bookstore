const mongoose = require("mongoose");

const connectionString=process.env.connectionString   //process objectil env vannu store aakum
mongoose
  .connect(
       connectionString        //connection string
  )
  .then(() => {
    console.log("successfully connected to mongodb");
  })
  .catch((err) => {
    console.log(err);
  });
