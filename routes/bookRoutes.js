  
  import { Router } from "express"

   import Book from "../Models/bookModels.js"
   import {
     getAllBooks, 
     getSingleBook,
     savingBook,
     updatingBook,
     deletingBook

   } from "../Controolers/bookCountroller.js"
  const router = Router()
  

//All books route
router.get("/" , getAllBooks)
router.get("/:id" , getSingleBook)
//get single book
router.get("/:id", (req ,res)=>{
    res.send("single book")
})
//saving books
router.post("/" , savingBook)
//update books

router.put("/:id", updatingBook)
//delete books

router.delete("/:id", deletingBook)

export default router