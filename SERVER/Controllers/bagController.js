const Bag = require("../Models/Bag")
const jwt = require('jsonwebtoken')
const Product = require("../Models/Product")
const User = require("../Models/User")

const addProduct = async (req, res) => {
    const { _id } = req.user
    const userId = _id
    const { productId, amount } = req.body

    if (!productId || !amount)
        return res.status(401).json({ massage: "the fields are required" })
    if (amount > 20 || amount < 1)
        return res.status(401).json({ massage: "invalid amount of products" })

    const prod = await Product.findById(productId).lean()
    if (!prod) {
        return res.status(404).json({ message: "product not found" })
    }

    const duplicate = await Bag.findOne({ productId: productId, userId: userId }).exec()

    if (duplicate) {

        if (duplicate.amount+amount> 20)
            return res.status(401).json({ massage: "too many products" })

        duplicate.amount = duplicate.amount + amount
        duplicate.totalPrice = prod.price * duplicate.amount

        const bagLine = await duplicate.save()
        return res.status(200).json({ massage: `set line in bugs created ${bagLine.productId}` })
    }
    else {
        const bagLine = await Bag.create({ productId: productId, userId: userId, amount: amount, totalPrice: prod.price * amount })
        return res.status(200).json({ massage: `new line in bugs created ${bagLine.productId}` })
    }
}


const getBag = async (req, res) => {
    const { _id } = req.user
    const userId = _id

    const bagLine = await Bag.find({ userId })
        .populate({
            path: 'userId',
            select: 'userName'
        })
        .populate({
            path: 'productId',
            select: 'name price picture'
        })
        .lean();
    if (!bagLine?.length) {
        return res.status(400).json({ massage: "no objects found" })
    }

    const formattedBag = bagLine.map(item => ({
        amount: item.amount,
        picture:item.productId.picture,
        productName:item.productId.name,
        totalPrice:item.totalPrice,
        productId:item.productId._id
    }));

    res.json(formattedBag);


}


const updateBag = async (req, res) => {
    const { _id } = req.user
    const userId = _id
    const { productId, amount } = req.body
    if (!productId || !amount)
        return req.status(400).json({ massage: "filed is required" })

    const bagLine = await Bag.findOne({ productId: productId, userId: userId }).exec()
    if (!bagLine)
        return res.status(400).json({ massage: "no object found" })

    const prod = await Product.findById(productId).lean()

    bagLine.amount = bagLine.amount + (amount)
    bagLine.totalPrice= bagLine.amount*prod.price
    if (bagLine.amount > 20 || bagLine.amount < 1)
        return res.status(401).json({ massage: "invalid amount of products" })

    const bagLine2 = await bagLine.save()
    return res.status(200).json({ massage: `set line in bugs created ${bagLine2.productId} ${amount} ` })

}


const deleteBagProduct = async (req, res) => {
    const { _id } = req.user
    const userId = _id
    const { productId } = req.body
    if (!productId)
        return req.status(400).json({ massage: "filed is required" })
    const bagLine = await Bag.findOne({ productId: productId, userId: userId }).exec()
    if (!bagLine)
        return res.status(401).json({ massage: "no object found" })
    await bagLine.deleteOne()
    res.json({ massage: `your object whith id ${bagLine._id} deleted` })

}





module.exports = { addProduct, getBag, updateBag, deleteBagProduct}