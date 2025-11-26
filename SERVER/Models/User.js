const mongoose=require("mongoose")
const Schema=mongoose.Schema

const userSchema=new Schema
(
    {
userName:
{
    type:String,
    require:true,
    lowercase:true,
    trim:true

},
password:
{
    type:String,
    require:true
},
name:
{
    type:String,
    require:true
},
email:
{
type:String,
lowercase:true,
trim:true
},
phone:
{
    type:String
},
roles:
{
    type:String,
    enum:['user','admin'],
    default:'user'
},
active:
{
    type:Boolean,
    default:true
},
    },
    {
timestamps:true
    }
)
module.exports=mongoose.model("User",userSchema)
