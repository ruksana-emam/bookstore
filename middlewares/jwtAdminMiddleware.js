const jwt = require("jsonwebtoken");

const jwtAdminMiddleware = async (req, res, next) => {
  //next:
  try {
    let token = req.headers.authorization.split(" ")[1];

    if (token) {
      //logic for decoding
      let jwtData = await jwt.verify(token, process.env.jwtSecret);
      console.log(jwtData);
      if (jwtData) {
        if (jwtData.userType == "Admin") {
          req.userMail = jwtData.email; //ading new key value pair

          next(); //to move to next controller in routes
        } else {
          res
            .status(401)
            .json({ message: "This operation can only be done by admin" });
        }
      }
    } else {
      res.status(400).json({ message: "Invalid token ,Please login" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error Occured in Server,while validating token" });
    console.log(error);
  }
};
module.exports = jwtAdminMiddleware;
