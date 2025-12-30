const {  mongoose } = require("mongoose");
 const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type :String,
        require: true
    }
    ,

    Password:{
        type:String,
        require:true
    }
,


 });

 const user = userSchema.model("user",userSchema);
 module.exports = user;