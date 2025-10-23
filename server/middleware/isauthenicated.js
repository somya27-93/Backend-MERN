import jwt from "jsonwebtoken"

const isauthenticated=async (req,res,next)=>{
    try{
     const token=req.cookies.token;
     if(!token){
        return res.status(401).json({
            success:false,
            message:"user not authenicated"
        })
     }
     const decode= jwt.verify(token,process.env.secret_key)
     if(!decode){
       return res.status(401).json({
        success:true,
        message:"invalid token"
       })
     }
     req.id=decode.userid;
     next();

    }
    catch( err){
console.log(err);

    }
}
export default isauthenticated