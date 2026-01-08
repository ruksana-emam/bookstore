//node disdvantage was--no routing available

const express = require("express");

const userController = require("./controllers/userController");
const jwtMiddleware = require("./middlewares/jwtMiddleware");
const bookController = require("./controllers/bookController");
const multerMiddleware = require("./middlewares/multerMiddleware");
const router = new express.Router();
const adminController=require('./controllers/adminController');
const jwtAdminMiddleware = require("./middlewares/jwtAdminMiddleware");
const jobController=require('./controllers/jobController')

const resumemulterMiddleware=require('./middlewares/resumeMulterMiddleware')
const applicationController=require('./controllers/applicationController')

const purchaseController=require('./controllers/purchaseController')
router.post("/registerUser", userController.registerUser);

router.post("/loginUser", userController.loginUser);

router.post("/googleAuth", userController.googleLogin);

router.post(
  "/addBook",
  jwtMiddleware,
  multerMiddleware.array("uploadedImages"),
  bookController.addBookController
);
//has 3 images to be shown so use array else **single** name given in model

router.get("/getAllBooks", jwtMiddleware, bookController.getAllBooks);
//used when you want to export only one thing--default export

router.get("/:id/getSingleBook", jwtMiddleware, bookController.getSingleBook);

router.get("/getLimitedBooks", bookController.getLimitedBooks);

router.patch(
  "/:id/updateProfile",
  jwtMiddleware,
  multerMiddleware.single("profilePic"),   //single used becos only one image is uploaded by the user
  userController.updateProfile
);

router.get('/getAllUsers',jwtAdminMiddleware,adminController.getAllUsers)


router.post('/addJob',jwtAdminMiddleware,jobController.addJobController)

router.get('/getAllJobs',jobController.getAllJobs)

router.delete('/:id/deleteJob',jwtAdminMiddleware,jobController.deleteJob)

router.post('/applyJob',resumemulterMiddleware.single('resume'),applicationController.applyJobController)

router.get('/getAllJobApplications',jwtAdminMiddleware,applicationController.getAllApplications)

router.post('/makePayment',jwtMiddleware,purchaseController.buyBook)

router.get('/getSoldBookByuser',jwtMiddleware,purchaseController.getSoldBookByUser)

router.get('/getPurchasedBooks',jwtMiddleware,purchaseController.getpurchaseHistory)

module.exports = router;
