import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { asyncHandler } from "../utils/asyncHandler";
import { UnauthorizedError } from "../errors";

export class UserController {
  static delete = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw new UnauthorizedError("No autenticado");

    const targetUserId = req.params.id;
    await UserService.deleteUser(req.user, targetUserId);

    res.json({ message: "Cuenta desactivada" });
  });

  static getMe = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw new UnauthorizedError("No autenticado");

    const user = await UserService.getMe(req.user.id);
    res.json(user);
  });

  static updateMe = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) throw new UnauthorizedError("No autenticado");

    const { fullName, email } = req.body;
    const user = await UserService.updateMe(req.user.id, { fullName, email });
    res.json(user);
  });
}
