import { prisma } from "../../shared/prisma";

const bcrypt = require('bcryptjs');


const createPatient= async(payload)=>{
const hashedPassword = await bcrypt.hash(payload.password, 10);
    const result =  await prisma.$transaction(async (tnx)=>{
        await tnx.user.create({
            data:{
                email: payload.email,
                password: hashedPassword
            }
        })

}
    )}