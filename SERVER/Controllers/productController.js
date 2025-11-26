const Product = require('../Models/Product')


const createProduct = async (req, res) => {

    const { name, price,picture,typeOfProduct, isExist, isDairy } = req.body
    if (!name || !price || !picture || !typeOfProduct)
        return res.status(400).json({ massage: "all the fields are required" })
    const duplicate = await Product.findOne({ name }).lean()
    if (duplicate)
        return res.status(400).json({ massage: "there is allredy name like this change name" })
    const product = await Product.create({ name, price,picture,typeOfProduct, isExist, isDairy })
    if (product)
        return res.status(201).json({ massage: `new ${product.name} created` })
    else
        return res.status(400).json({ massage: "invalid product!!" })


}
const deleteProduct = async (req, res) => {

    const { id } = req.body
    if (!id)
        return req.status(400).json({ massage: "filed is required" })
    const product = await Product.findById(id).exec()
    if (!product)
        return res.status(400).json({ massage: "no product found" })
    await product.deleteOne()
    res.json({ massage: `your ${product.name} whith id ${product._id} deleted` })

}


const updateProduct = async (req, res) => {
    const { id, name,picture, typeOfProduct, isExist, isDairy, price } = req.body
    if (!id || !name)
        return req.status(400).json({ massage: "fileds are required" })

        const duplicate = await Product.findOne({ name }).lean()
    if (duplicate && duplicate._id!=id)
        return res.status(400).json({ massage: "there is allredy name like this change name" })

    const product = await Product.findById(id).exec()
    if (!product)
        return res.status(400).json({ massage: "product not found" })


    product.name = name
    product.typeOfProduct = typeOfProduct
    product.isExist = isExist
    product.isDairy = isDairy
    product.price = price
    product.picture=picture

    const updateProduct = await product.save()

    res.json(`${updateProduct.name} updated`)

}




const getAllProducts = async (req, res) => {
    const product = await Product.find().lean()
    if (!product)
        return res.status(400).json({ massage: "no products found" })
    res.json(product)
}




module.exports = { createProduct, deleteProduct, updateProduct, getAllProducts }