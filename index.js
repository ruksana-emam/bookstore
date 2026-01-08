require('dotenv').config()
//dot env ---npm i dotenv
const express = require("express");

const cors = require("cors");    //common js module system in node

//connection to link mongodb
require('./dbConfig')

const router=require('./routes')

const server = new express();  //creating server using express

//to connect with different origins like react angular(5173,4000)
server.use(cors());   //third party application level middlewaare

//to parse as middleware
server.use(express.json());

//his is a built-in middleware function in Express. It serves static files and is based on serve-static.
server.use('/uploads',express.static('./uploads'))   //if /upload comes use file uploads
server.use(router)

//port to listen
const Port = 3000;
server.listen(Port, () => {
  console.log("server is successfully running in", Port);
});
