import { Request, Response } from "express";
import { UserModel } from "../model/UserSchema";

interface TypeRequestHandler<P = {}, ResBody = any, ReqBody = any> {
  (
    req: Request<P, ResBody, ReqBody>,
    res: Response<ResBody>,
  ): Promise<any> | any;
}

class UserController {
  public update: TypeRequestHandler = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const accountExists = await UserModel.findById(id);

      if (!accountExists)
        return res.status(404).json({ message: "Account not found" });
      const { username, email, password } = req.body;
    } catch (error) {}
  };
}
