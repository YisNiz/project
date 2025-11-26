const express=require("express")
const router=express.Router()
const bagController=require("../Controllers/bagController")

const verifyJWT=require("../middleware/verifyJWT")

router.use(verifyJWT)

router.post("/",bagController.addProduct)
router.put("/",bagController.updateBag)
router.delete("/",bagController.deleteBagProduct)
router.get("/",bagController.getBag)

module.exports=router
