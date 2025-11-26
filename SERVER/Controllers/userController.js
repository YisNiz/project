const User = require("../Models/User")
const bcrypt=require('bcrypt')
const jwt=require("jsonwebtoken")

const login=async (req,res)=>
    {
      const {userName,password}=req.body
      if (!userName || !password)
        return res.status(400).json({massage:"all fields are required!"})

      const foundUser=await User.findOne({userName}).lean()
      if(!foundUser || !foundUser.active)
        return res.status(401).json({massage:"unauthorized user!"})

      const match=await bcrypt.compare(password,foundUser.password)
      if(!match)
        return res.status(401).json({massage:"unauthorized user!"})

      const userInfo={_id:foundUser._id,name:foundUser.name,userName:foundUser.userName,roles:foundUser.roles,active:foundUser.active,email:foundUser.email,phone:foundUser.phone}
      const accessToken=jwt.sign(userInfo,process.env.ACCESS_TOKEN_SECRET)
      
      return res.json({yourAccessToken:accessToken,"roles":foundUser.roles})

    }


    
const register =async (req,res)=>
    {
      const {userName,password,name,email,phone}=req.body
      if(!name || !userName || !password)
        {
            return res.status(400) .send({massage:"userName name and password are required"})
        }
      const duplicate=await User.findOne({userName})
      if(duplicate)
        return res.status(409).send({massage:"duplicate username"})

      const hashPwd=await bcrypt.hash(password,10)
      const userObject={userName,password:hashPwd,name,email,phone}

      const user=await User.create(userObject)
      if(user)
        return res.status(201).json({massage:`new user ${user.userName} created`})
      else
        return res.status(400).send({massage:"invalid user recived"})
      
    }

module.exports={login,register}



