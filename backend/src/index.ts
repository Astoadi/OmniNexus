import cookieParser from "cookie-parser";
import cors from 'cors';
import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import status from "http-status";
import AuthRouter from "./modules/auth/auth.routes.js";
import mallRouter from "./modules/mall/mall.routes.js";
import shopRouter from "./modules/shop/shop.routes.js";
import userRouter from "./modules/user/user.routes.js";
import { checkConnection } from "./config/db.js";
import productRouter from "./modules/product/product.routes.js";
import cartRouter from "./modules/cart/cart.routes.js";
import orderRouter from "./modules/order/order.routes.js";

const PORT: number = Number(process.env.PORT) || 3000;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
//cors middleware

app.use(cors({
    //origin: [Number(process.env.IN_PROD)===0?process.env.LOCAL_ORIGIN:process.env.PROD_ORIGIN],
    origin:["http://localhost:5173"],
    methods: ['GET', 'POST', 'PUT', 'DELETE','PATCH','OPTIONS'],
    credentials: true
}));


//auth route
app.use("/auth", AuthRouter);
app.use("/user", userRouter);
app.use("/mall", mallRouter);
app.use("/shop", shopRouter);
app.use("/product", productRouter);
app.use("/cart", cartRouter);
app.use("/order", orderRouter);

//server health check route
app.get("/healthz", (req: Request, res: Response) => {
  res.status(status.OK).json({ message: "health ok" });
});

app.use((req: Request, res: Response, next: NextFunction) => {
  next(new Error("Page doest not exist"));
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const errStatus = err.statusCode || status.INTERNAL_SERVER_ERROR;
  res.status(errStatus).json({
    message: err.message || "Internal Server Error",
  });
});

const startServer = async () => {
  await checkConnection();
  app.listen(PORT, () => console.log(`server started at port ${PORT}`));
};
await startServer();
