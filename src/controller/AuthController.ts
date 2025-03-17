import { UserModel } from "../model/UserSchema";
import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { load } from "ts-dotenv";
import jwt from "jsonwebtoken";

interface TypeRequestHandler<P = {}, ResBody = any, ReqBody = any> {
  (
    req: Request<P, ResBody, ReqBody>,
    res: Response<ResBody>,
  ): Promise<any> | any;
}

class AuthController {
  public register: TypeRequestHandler = async (req: Request, res: Response) => {
    try {
      const salt = 10;
      const { username, email, password } = req.body;

      if (!username || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const hashed = await bcrypt.hash(password, salt);

      const user = new UserModel({
        username,
        email,
        password: hashed,
        image: "",
        is_active: true,
      });

      await user.save();

      return res
        .status(201)
        .json({ message: "Successfully registered.", data: user });
    } catch (error) {
      return res.status(500).json({
        message: "Failed to register, please check your credentials.",
      });
    }
  };

  public login: TypeRequestHandler = async (req: Request, res: Response) => {
    try {
      const env = load({
        APP_JWT_TOKEN: String,
      });

      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      }

      const user = await UserModel.findOne({ email });
      if (!user) {
        return res.status(404).json({
          message: "Account not found, please check your credentials",
        });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid password" });
      }

      const token = jwt.sign(
        { _id: user._id, email: user.email },
        env.APP_JWT_TOKEN,
        { expiresIn: "1h" },
      );

      return res.status(200).json({
        message: "Login successful",
        token,
        user: { _id: user._id, username: user.username, email: user.email },
      });
    } catch (error) {
      return res.status(500).json({
        message: "Failed to login, please try again",
      });
    }
  };
  public me: TypeRequestHandler = async (req: Request, res: Response) => {
    try {
      const env = load({
        APP_JWT_TOKEN: String,
      });

      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res
          .status(401)
          .json({ message: "Unauthorized, token required" });
      }

      const token = authHeader.split(" ")[1];

      const decode: any = jwt.verify(token, env.APP_JWT_TOKEN);
      if (!decode) return res.status(401).json({ message: "Invalid token" });

      const user = await UserModel.findById(decode._id).select("-password");
      if (!user) return res.status(401).json({ message: "User not found." });

      return res
        .status(200)
        .json({ message: "Successfully fetched user.", data: user });
    } catch (error) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }
  };
}

export default new AuthController();
