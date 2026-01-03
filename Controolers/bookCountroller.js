import Book from "../Models/bookModels.js";
import mongoose from "mongoose";


//get all books

export const getAllBooks =    async    (req , res)=>{
   const books = await Book.find()
   try {
    res.status(200).json({
        success: true , 
        data : books
    })
    
   } catch (error) {
    res.status(500).json({
        success: false , message: `Error${error.message}`
    })
    
   }
}
//get single book 
export const getSingleBook = async (req , res)=>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({
            success: false ,
            message: "valid bookId"
        })
    }


try {
    const singlebok = await Book.findById(id)

    res.status(200).json({
        success: true,
        data: singlebok
    })
} catch (error) {
    res.status(500).json({
        success: false ,
        message: `Error - ${error.message}`
    })
}

}
//saving book 

export const savingBook =   async(req ,res)=>{
  // console.log(req.body)
  const bookData = req.body
  if(!bookData.title || !bookData.price || !bookData.author || !bookData.description|| !bookData.language){
    res.status(400).json({
        success: false , message:"please fill All filds"
        //savin boook
     
    })
  }
     const newBook =  new Book(bookData)
     try {
        await newBook.save();
        res.status(200).send({
            success:true ,
            data: newBook,
             message:"successfully book savin"
        })
        
     } catch (error) {
        res.status(500).json({
            success: false, message:`Error  -${error.message}`
        })
        
     }
}

export const updatingBook =    async (req, res)=>{
 const {id} = req.params;
 const upadateBook = req.body;
   if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({
            success: false ,
            message: "valid updating book"
        })
    }
    try {
        const infoBook = await Book.findByIdAndUpdate(id, upadateBook , {new : true})
        res.status(200).json({
            success: true ,
            data: infoBook
        })
        
    } catch (error) {
        res.status(500).json({
            success: false ,
            message: `Error - ${error.message}`
        })
        
    }


 

}
export  const deletingBook =    async  (req, res )=>{
     const {id} = req.params;

   if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({
            success: false ,
            message: "valid updating book"
        })
    }
    try {
        await Book.findByIdAndDelete(id)
          res.status(200).json({
            success: true ,
          message: "book deleted "
        })
        
        
    } catch (error) {
          res.status(500).json({
            success: false ,
            message: `Error - ${error.message}`
        })
        
    }

   
}