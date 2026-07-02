import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/auth.service";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { fullName, email, password } = req.body;

      const data = await AuthService.register(fullName, email, password);

      const { password: _, ...userWithoutPassword } = data.user;

      res.status(201).json({
        user: userWithoutPassword,
        token: data.token,
      });
    } catch (error) {
      next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const data = await AuthService.login(email, password);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }
}
