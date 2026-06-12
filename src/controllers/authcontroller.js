//import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { prisma } from "../config/db.js";
const register = async (req,res)=>{
    const {name,email,password} = req.body;

    const userExists = await prisma.user.findUnique({
        where: { email: email },
    });

    if (userExists) {
        return res.status(400).json({ message: "User already exists" });
    }

    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //create user
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword
        }
    });

    res.status(201).json({ 
        status: "success",
        data:{
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        }
     });
}

export {register}