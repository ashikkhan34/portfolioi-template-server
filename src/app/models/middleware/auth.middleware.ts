import jwt from 'jsonwebtoken'
import type { NextFunction, Request, Response } from "express";


//TOKEN VERIFY
export const auth = (req:Request,res:Response,next:NextFunction) =>{
    const token = req.headers.authorization?.split(' ')[1]
    if(!token) return res.status(401).json({message:'unauthorize'})

        try{
            const decoded:any = jwt.verify(token, process.env.SECRET_TOKEN!);
            (req as any).user = decoded;
            next()
        }catch{
            return res.status(401).json({message:'Invalid token'})
        }
}


//role base access
export const checkRole = (...roles:string[])=>{
    (req:any, res:Response, next:NextFunction) =>{
        if(!req.user || !roles.includes(req.user.role)){
            return res.status(403).json('Forbidden: you have no access')
        }
        next()
    }
    
}