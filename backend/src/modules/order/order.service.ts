import { db } from "../../config/db.js"

export const getProductByIdService=async(productId:string)=>{
    await db.transaction(async (tx)=>{
        const product=await tx
    });
}