import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { log } from "node:console";

const createPatient= catchAsync(
    async (req:Request, res:Response) => {


        log("Creating patient with data:", req.params);

        
        res.status(200).json({
            success: true,
            message: "Patient created successfully",
            data: null
        });
    }
)
export const UserController = {
    createPatient
}