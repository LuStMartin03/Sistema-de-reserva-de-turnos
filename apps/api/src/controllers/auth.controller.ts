import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { asyncHandler } from "../utils/asyncHandler";

export class AuthController {
  static register = asyncHandler(async (req: Request, res: Response) => {
    const { fullName, email, password } = req.body;

    const data = await AuthService.register(fullName, email, password);

    res.status(201).json({
      user: data.user,
      token: data.token,
    });
  });

  static login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const data = await AuthService.login(email, password);
    res.json(data);
  });
}
