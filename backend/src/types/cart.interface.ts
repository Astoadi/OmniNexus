import { Request } from "express";

export interface cartInterface extends Request{
    cartId?:string,
}