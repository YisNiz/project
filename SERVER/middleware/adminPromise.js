const jwt=require('jsonwebtoken')


const adminPromise=(req,res,next)=>
    {
        const {roles}=req.user
        if(roles==='admin')
            next()
        else
           return res.status(401).json({massage:"you dont have permishen to do this functions"})
    }

    module.exports=adminPromise