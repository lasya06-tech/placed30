const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const User=require('../models/User');

//register an user

router.post('/register',async(req,res)=>{
    try{
        const member=new User({
            name:req.body.name,
            password:req.body.password
        });

        if(!req.body.name){
            return res.json({msg:`Please Enter a Valid Name`});
        }

        const salt=await bcrypt.genSalt(10);
        const hashpass=await bcrypt.hash(req.body.password,salt);

        member.password=hashpass;

        await member.save();

        res.json({msg:`User Registered Successfully`});
    }
    catch(err){
        res.json({msg:`error registering user`});
    }
});

router.post('/login',async(req,res)=>{
    try{
        const user=await User.findOne({name:req.body.name});

        if(!user){
            return res.json({msg:`No user found with name ${req.body.name}`});
        }
        else{
            const validpass=await bcrypt.compare(
                req.body.password,
                user.password
            );

            if(!validpass){
                return res.json({msg:`Invalid Password`});
            }
            else{
                const payload={
                    id:user.id,
                    name:user.name
                };

                const token=jwt.sign(
                    payload,
                    process.env.JWT_SECRET_KEY,
                    {expiresIn:3600}
                );

                res.json({
                    msg:`User Logged in Successfully`,
                    token:token
                });
            }
        }
    }
    catch(err){
        res.json({msg:`error logging in user`});
    }
});

//get all users
router.get('/users',async(req,res)=>{
    const found=await User.find();

    if(found){
        res.json(found);
    }
    else{
        res.status(400).json({msg:`No users found`});
    }
});

//get user by id
router.get('/users/:id',async(req,res)=>{
    const found=await User.findById(req.params.id);

    if(found){
        res.json(found);
    }
    else{
        res.status(400).json({
            msg:`No user found with id ${req.params.id}`
        });
    }
});

module.exports=router;