const jwt=require('jsonwebtoken')

const verifyJWT=(req,res,next)=>
{
  const userHeader=req.headers.authorization || req.headers.Authorization
  if(!userHeader?.startsWith('Bearer '))
    return res.status(401).json({massage:"you didnt put your token or you didnt starting it whith correct syntax"})
  const token=userHeader.split(' ')[1]

  jwt.verify(
    token,
    process.env.ACCESS_TOKEN_SECRET,
    (err,decoded)=>
    {
        if(err) return res.status(403).json({massage:"the token didnt execute whit the program password or the token is invalid"})
           req.user=decoded
            next()
    }
     
  )


}
module.exports=verifyJWT