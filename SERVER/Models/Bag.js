const mongoose=require("mongoose")
const Schema=mongoose.Schema

const bagSchema=new Schema
(
{
    amount:
    {
        type:Number,
        required:true,
        min:1,
        max:20
    },
    totalPrice:
    {
        type:Number,
        required:true
    },
    userId:
    {
        type:mongoose.ObjectId,ref:'User',
        required:true
    },
    productId:
    {
       type:mongoose.ObjectId,ref:'Product'
    }


},

    {
        timestamps:true
    }
)

module.exports=mongoose.model('Bag',bagSchema)

