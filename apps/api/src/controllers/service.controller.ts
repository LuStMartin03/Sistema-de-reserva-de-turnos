import { Request, Response, NextFunction } from "express";
import { ServiceService } from "../services/service.service";

export class ServiceController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const services = await ServiceService.getAll();
      res.json(services);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const service = await ServiceService.getById(id);
      res.json(service);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, price, durationMin } = req.body;

      const service = await ServiceService.create({
        name,
        price,
        durationMin,
      });

      res.status(201).json(service);
    } catch (error) {
      next(error);
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const service = await ServiceService.update(id, req.body);
      res.json(service);
    } catch (error) {
      next(error);
    }
  }

  static async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await ServiceService.delete(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
