import { Request, Response } from "express";
import { AppointmentService } from "../services/appointment.service";
import { asyncHandler } from "../utils/asyncHandler";
import { UnauthorizedError } from "../errors";

export const create = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new UnauthorizedError("No autenticado");

  const { serviceId, date, timeSlotId } = req.body;

  const appointment = await AppointmentService.create({
    userId: req.user.id,
    serviceId,
    timeSlotId,
    date: new Date(date),
  });

  res.status(201).json(appointment);
});

export const getAll = asyncHandler(async (_req: Request, res: Response) => {
  const appointments = await AppointmentService.getAll();
  res.json(appointments);
});

export const getMine = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new UnauthorizedError("No autenticado");

  const appointments = await AppointmentService.getMine(req.user.id);
  res.json(appointments);
});

export const cancel = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new UnauthorizedError("No autenticado");

  const { id } = req.params;
  const appointment = await AppointmentService.cancel(id, req.user);
  res.json(appointment);
});

export const getMyAppointments = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new UnauthorizedError("No autenticado");

  const { future, past } = req.query;

  const appointments = await AppointmentService.getMyAppointments(
    req.user.id,
    {
      future: future === "true",
      past: past === "true",
    }
  );

  res.json(appointments);
});
