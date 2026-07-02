import { Request, Response } from "express";
import { TimeSlotService } from "../services/timeSlot.service";
import { asyncHandler } from "../utils/asyncHandler";

export class TimeSlotController {
  static create = asyncHandler(async (req: Request, res: Response) => {
    const { time } = req.body;
    const slot = await TimeSlotService.create(time);
    res.status(201).json(slot);
  });

  static getActive = asyncHandler(async (_req: Request, res: Response) => {
    const slots = await TimeSlotService.getActive();
    res.json(slots);
  });

  static deactivate = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const slot = await TimeSlotService.delete(id);
    res.json(slot);
  });
}
