const  user = require('../model/authModel');
const json = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// register Account as a Admin
exports.register=async(req,res)=>{
    const {email,password } = req.body
     if(!email || !password){
return res.status(400).json({mas:"All field is required"});
    }

try {
    
    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = newUser({
        name:"Admin",
        email,
        password:hashedPassword
    })
    await newUser.save();
    return res.status(201).json({msg:"Admin registerSucessfully "})

} catch (error) {
    console.error(error.message);
}
}
// login Methods 
exports.login = async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
return res.status(400).json({mas:"All field is required"});
    }
    try {
        const ExistingUser = await user.findOne(email);
        if(!ExistingUser){
            return res.status(404).json({msg:"User doesn't exist"})
        }
        const pass = await bcrypt.compare(password,ExistingUse)
        if(!pass){
            return res.status(401).json({msg:"Invalid Credentials"});
        }
    } catch (error) {
        return res.status(500).json({msg:"Internal Server error"})
    }

}