const express = require("express");
const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')
const userschema=require('../model/Authschema')
const verifyjwt=require('../middleware/verifyjwt')
const router = express.Router();
require ('dotenv').config();
const Jwt_sec=process.env.JWT_secret


//signup api
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (!name || !password || !email) {
            return res.status(400).json({ msg: 'all fields required' });
        }

        const checuser = await userschema.findOne({ email });
        if (checuser) {
            return res.status(400).json({ msg: 'user already present' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashpassword = await bcrypt.hash(password, salt);

        const newuser = await userschema.create({ name, email, password: hashpassword });

        const token = jwt.sign({ id: newuser._id }, process.env.JWT_secret);

        return res.status(200).json({
            msg: "signup successfully",
            user: { id: newuser._id, name: newuser.name, email: newuser.email },
            token
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'internal server error' });
    }
});



//loginapi

router.post('/login',async(req,res)=>{
    const {email,password}=req.body;
    try{
        if(!email||!password){
            return res.status(400).json({msg:'required all fields'})
        }
        const checkuser=await userschema.findOne({email})
        if(checkuser){
           const comparepass=await bcrypt.compare(password,checkuser.password)
           if(comparepass){
            const token=jwt.sign({id:checkuser._id},Jwt_sec)
            return res.status(200).json({success: true, msg: 'login successfully', token})

           }else{
            return res.status(404).json({msg:'invalid credentials'})
           }
       
        }else{
            return res.status(404).json({success:false,msg:'user not found'})
        }

    }
    catch(err){
        return res.status(500).json({success:false,msg:'internal server error',err})

    }
})

//getuser
router.get('/getuser',verifyjwt,async(req,res)=>{
    try{
        const id=req.user.id
        const user=await userschema.findById(id).select("-password")
        return res.status(200).json({msg:'user fetched',user})

    }
    catch(err){
        return res.status(500).json({msg:'user not fetch',err})

    }
})

module.exports=router


