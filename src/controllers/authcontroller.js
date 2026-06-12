//import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { prisma } from "../config/db.js";
import { generateToken } from "../utils/generateToken.js";



//register user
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
//!SECTION In real application, you would generate a JWT token here and send it to the client
    const token = generateToken(user.id,res);

    res.status(201).json({ 
        status: "success",
        data:{
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            },
            token,
        }
     });
}


//!SECTION LOGIN USER
const login = async (req,res)=>{
    const {email,password} = req.body;

    const user = await prisma.user.findUnique({
        where: { email: email },
    });

    if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    //!SECTION In real application, you would generate a JWT token here and send it to the client
    const token = generateToken(user.id,res);

    res.status(200).json({ 
        status: "success",
        data:{
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            },
            token
        }
     });
}
//login user
const logout = async (req,res)=>{
    res.cookie("token","",{
        httpOnly: true,
        expires: new Date(0)
    })
    res.cookie("jwt","",{
        httpOnly: true,
        expires: new Date(0)
    })
    res.status(200).json({ message: "Logged out successfully" });
}
export {register, login, logout}