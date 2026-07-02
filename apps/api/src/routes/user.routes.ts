import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, UserController.getMe);
router.put("/me", authMiddleware, UserController.updateMe);
router.delete("/:id", authMiddleware, UserController.delete);

export default router;
