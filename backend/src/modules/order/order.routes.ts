import { Router } from "express";

const orderRouter = Router({ mergeParams: true });

//placing direct order for single product with provided qty for both types just ask which type of order customer want to place

//checking out the cart with prebook/normal status

//cancelling a particular of both types(prebook,normal)

export default orderRouter;
