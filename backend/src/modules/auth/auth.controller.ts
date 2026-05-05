import bcrypt from "bcrypt";
import { Request, Response } from "express";
import status from "http-status";
import jwt from "jsonwebtoken";
import { jwtTokenPayload } from "../../types/jwtPayload.js";
import { newUserType, userRoles } from "../../types/user.interface.js";
import {
  getUserByEmail,
  getUserById,
  isEmailExists,
  registerUser,
} from "./auth.service.js";
import { loginBody, registerBody } from "./auth.validation.js";

//register a user
export const registerController = async (req: Request, res: Response) => {
  //inputs taken name,email,password,role
  const inputs = req.body as registerBody["body"];
  //check if this email already exists
  const exists = await isEmailExists(inputs.email);
  if (exists) {
    return res.status(status.CONFLICT).json({
      message: "email already exists",
    });
  }
  //hashing the user password
  const hashedPassword = await bcrypt.hash(
    inputs.password,
    Number(process.env.BCRYPT_SALT),
  );
  //creating new user with the inputs
  const newUser: newUserType = {
    name: inputs.name,
    email: inputs.email,
    password: hashedPassword,
    role: inputs.role as userRoles,
  };
  type jsonUser = Omit<newUserType, "password" | "id" | "createdAt">;
  const { password, id, createdAt, ...restUserData } =
    await registerUser(newUser);
  res.json({ message: "signUp successfull", user: restUserData as jsonUser });
};

//handling a local login
export const loginController = async (req: Request, res: Response) => {
  //email and password are taken
  //checking if this email record exists
  const { email: inpEmail, password: inpPassword } =
    req.body as loginBody["body"];
  const exists = await isEmailExists(inpEmail);
  if (!exists) {
    return res.status(status.CONFLICT).json({
      message: "email doesn't exist",
    });
  }
  const dbUser = await getUserByEmail(inpEmail);
  if (!dbUser) {
    return res.status(status.UNAUTHORIZED).json({
      message: "invalid email or password",
    });
  }
  //check if the password is right
  const isPasswordCorrect = await bcrypt.compare(inpPassword, dbUser.password!);
  if (!isPasswordCorrect) {
    return res.status(status.UNAUTHORIZED).json({
      message: "wrong email or password",
    });
  }
  //generate jwt
  //and separating the accessToken and refreshToken
  const jwt_secret: string = process.env.JWT_SECRET || "secret";
  const accessToken = jwt.sign(
    {
      userId: dbUser.id,
      userRole: dbUser.role,
    },
    jwt_secret,
    {
      expiresIn: "1h",
    },
  );

  const refreshToken = jwt.sign(
    {
      userId: dbUser.id,
      userRole: dbUser.role,
    } as jwtTokenPayload,
    jwt_secret,
    {
      expiresIn: "1d",
    },
  );
  //setting the jwt in the cookies
  res
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    })
    .header("Authorization", accessToken);
  //return the access token with role attached
  return res.status(status.OK).json({
    message: "login successfull",
    accessToken: accessToken, // Put it in the body!
    user: { id: dbUser.id, role: dbUser.role },
  });
};

//refresh route controller
export const refreshController = async (req: Request, res: Response) => {
  const refreshToken = req.cookies["refreshToken"];
  if (!refreshToken) {
    return res.status(401).send("Access Denied. No refresh token provided.");
  }

  try {
    const secretKey = process.env.JWT_SECRET || "secret";
    const decoded = jwt.verify(refreshToken, secretKey) as jwtTokenPayload;
    const user = await getUserById(decoded.userId);
    if (user.length === 0) {
      return res.status(status.NOT_FOUND).json({
        message: "user not found",
      });
    }
    const accessToken = jwt.sign(
      {
        id: user[0].id,
        role: user[0].role,
      },
      secretKey,
      { expiresIn: "1h" },
    );

    const newRefreshToken = jwt.sign(
      {
        userId: user[0].id,
        userRole: user[0].role,
      },
      secretKey,
      { expiresIn: "1d" },
    );

    //overriting the old cookie
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    //writing the headers
    return res.status(status.OK).json({
      message: "success",
      accessToken: accessToken, // Put it in the body!
      user: { id: user[0].id, role: user[0].role },
    });
    // res.header("Authorization", accessToken).send({
    //   id: user[0].id,
    //   role: user[0].role,
    // });
  } catch (error) {
    return res.status(400).send("Invalid refresh token.");
  }
};

export const protectedControllerCheck = (req: Request, res: Response) => {
  res.status(status.OK).json({
    userId: req.userId,
    userRole: req.userRole,
  });
};


export const logoutController = async (req: Request, res: Response) => {
  // 1. Clear the refreshToken cookie
  // Note: The options (httpOnly, sameSite, secure) should ideally match 
  // the ones used when setting the cookie for maximum compatibility.
  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  // 2. Return a success response
  // The client side should also be instructed to delete the accessToken from memory
  return res.status(status.OK).json({
    message: "Logout successful",
  });
};

//later use of refresh tokens
// async function refreshMyToken() {
//   const response = await fetch('/refresh', { method: 'POST' });

//   if (response.ok) {
//     const data = await response.json();
//     memoryToken = data.accessToken; // Update our memory with the new token
//   } else {
//     // Refresh token expired too -> Send user to Login page
//     window.location.href = '/login';
//   }
// }
