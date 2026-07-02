import { Request, Response, NextFunction } from "express";
import { TimeSlotService } from "../services/timeSlot.service";

export class TimeSlotController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { time } = req.body;

      if (!time) {
        return res.status(400).json({ message: "Time is required" });
      }

      const slot = await TimeSlotService.create(time);
      res.status(201).json(slot);
    } catch (error) {
      next(error);
    }
  }

  static async getActive(req: Request, res: Response, next: NextFunction) {
    try {
      const slots = await TimeSlotService.getActive();
      res.json(slots);
    } catch (error) {
      next(error);
    }
  }

  static async deactivate(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const slot = await TimeSlotService.delete(id);
      res.json(slot);
    } catch (error) {
      next(error);
    }
  }
}
