const express=require("express")
const router=express.Router()
const productController=require("../Controllers/productController")

const verifyJWT=require("../middleware/verifyJWT")
const adminPromise=require("../middleware/adminPromise")

router.get("/",productController.getAllProducts)

router.use(verifyJWT)


router.use(adminPromise)

router.post("/",productController.createProduct)
router.delete("/",productController.deleteProduct)
router.put("/",productController.updateProduct)



module.exports=router


