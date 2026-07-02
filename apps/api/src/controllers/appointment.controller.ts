import { Request, Response, NextFunction } from "express";
import { AppointmentService } from "../services/appointment.service";

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = (req as any).user.id;
    const { serviceId, date, timeSlotId } = req.body;

    const appointment = await AppointmentService.create({
      userId,
      serviceId,
      timeSlotId,
      date: new Date(date),
    });

    res.status(201).json(appointment);
  } catch (error) {
    next(error);
  }
}

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const appointments = await AppointmentService.getAll();
    res.json(appointments);
  } catch (error) {
    next(error);
  }
}

export async function getMine(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = (req as any).user.id;
    const appointments = await AppointmentService.getMine(userId);
    res.json(appointments);
  } catch (error) {
    next(error);
  }
}

export async function cancel(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const user = (req as any).user;

    const appointment = await AppointmentService.cancel(id, user);
    res.json(appointment);
  } catch (error) {
    next(error);
  }
}

export async function getMyAppointments(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { future, past } = req.query;

    const appointments = await AppointmentService.getMyAppointments(
      req.user.id,
      {
        future: future === "true",
        past: past === "true",
      }
    );

    res.json(appointments);
  } catch (error) {
    next(error);
  }
}
