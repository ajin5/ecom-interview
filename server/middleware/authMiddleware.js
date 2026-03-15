import jwt from "jsonwebtoken"

const authMiddleware = (req, res, next)=>{
    try{
        const authHeader = req.headers.authorization
        if(!authHeader){
            return res.status(401).json({message:"no token"})
        }
        const token = authHeader.split(" ")[1]
        const codedecoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user = codedecoded
        next()

    }catch(error){
        res.status(401).json({message:"invalid token"})

    }
}

export default authMiddleware


