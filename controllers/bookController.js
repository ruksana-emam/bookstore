const bookModel = require("../models/bookModel");

exports.addBookController = async (req, res) => {
  try {
    let {
      title,
      author,
      price,
      abstract,
      noOfPages,
      imageUrl,
      discountPrice,
      publisher,
      language,
      ISBN,
      category,
    } = req.body; //object destructuring
    let userMail = req.userMail;

    // console.log(userMail);

    // console.log(
    //   title,
    //   author,
    //   price,
    //   abstract,
    //   noOfPages,
    //   imageUrl,

    //   discountPrice,
    //   publisher,
    //   language,
    //   ISBN,
    //   category
    // );

    // console.log(req.files);    //array of objects--from only filename taken use map method

    let uploadedImages = req.files.map((eachFile) => eachFile.filename); //we get each uploaded images(filename)

    //  console.log(uploadedImages)

    let existingBook = await bookModel.findOne({ title: title }); //find-return array,findOne---object
    if (existingBook) {
      res.status(409).json({ message: "Book with this title already added" });
    } else {
      //logic to add book
      let newBook = new bookModel({
        title,
        author,
        price,
        abstract,
        noOfPages,
        imageUrl,

        discountPrice,
        publisher,
        language,
        ISBN,
        category,
        uploadedImages,
        userMail,
      });
      await newBook.save();
      res.status(201).json({ message: "succesfully created", newBook });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getAllBooks = async (req,res) => {
  try {

    let searchKey=req.query.search   //for searching the book
    
    let searchQuery={
      title:{
        $regex:searchKey  ,  //regular expressions ==nammal udheshikuna patternil oru specific term undo ennu ariyan
        $options:'i'
      }
    }

    let AllBooks = await bookModel.find(searchQuery);
    res.status(200).json({ message: "Book list is here" , AllBooks});
  } catch (error) {
    res.status(500).json({ message: "Error occured in server  " });
  }
};  

//to show 6 books without loggging
exports.getLimitedBooks=async(req,res)=>{
  try {
      let getLimitedBooks=await bookModel.find().limit(6)
      res.status(200).json({message:'list of limited books are here',getLimitedBooks})

  } catch (error) {
    res.status(500).json({message:"Error occured in server"})
  }
} 


exports.getSingleBook=async(req,res)=>{
      
       try {
          let{id}=req.params
          let singleBook=await bookModel.findById({_id:id})
          res.status(200).json(singleBook)
       } catch (error) {
         res.status(500).json({message:"Error occured in server"})
       }
}