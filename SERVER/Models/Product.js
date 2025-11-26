const mongoose=require("mongoose")
const Schema=mongoose.Schema

const productSchema=new Schema
(
{
 name:
 {
    type:String,
    require:true,
    unique:true
 },
 price:
 {
  type:Number,
  require:true,
 },
  picture: 
  {
    type: String,
    required: true
  },
 isExist:
 {
    type:Boolean,
    default:true,

 },
 isDairy:
 {
    type:Boolean,
    default:true
 },
typeOfProduct:
{
    type:String,
    enum:['ice-cream','shake','bio','frozen','vafel-belgi','krep','hot-drinks','ice-coffy'],
    require:true
}

},

    {
        timestamps:true
    }
)

module.exports=mongoose.model('Product',productSchema)

