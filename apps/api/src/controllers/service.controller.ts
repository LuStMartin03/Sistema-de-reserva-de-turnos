import { Request, Response } from "express";
import { ServiceService } from "../services/service.service";
import { asyncHandler } from "../utils/asyncHandler";

export class ServiceController {
  static getAll = asyncHandler(async (_req: Request, res: Response) => {
    const services = await ServiceService.getAll();
    res.json(services);
  });

  static getById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const service = await ServiceService.getById(id);
    res.json(service);
  });

  static create = asyncHandler(async (req: Request, res: Response) => {
    const { name, price, durationMin } = req.body;

    const service = await ServiceService.create({
      name,
      price,
      durationMin,
    });

    res.status(201).json(service);
  });

  static update = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const service = await ServiceService.update(id, req.body);
    res.json(service);
  });

  static remove = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await ServiceService.delete(id);
    res.status(204).send();
  });
}
