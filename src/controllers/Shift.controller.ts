import { Request, Response } from "express";
import { Shift, ShiftI } from "../models/Shift";
import { User } from "../models/authorization/User";

export class ShiftController {
  // Get all shifts including active responsible user
  public async getAllShifts(req: Request, res: Response): Promise<void> {
    try {
      const shifts = await Shift.findAll({
        include: [
          {
            model: User,
            where: { is_active: "ACTIVE" },
            required: false,
            attributes: ["id", "username", "email"],
          },
        ],
      });

      res.status(200).json({ shifts });
    } catch (error) {
      res.status(500).json({ error: "Error fetching shifts" });
    }
  }

  // Get shift by ID
  public async getShiftById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const shift = await Shift.findOne({
        where: { id },
        include: [
          {
            model: User,
            where: { is_active: "ACTIVE" },
            required: false,
            attributes: ["id", "username", "email"],
          },
        ],
      });

      if (shift) {
        res.status(200).json({ shift });
      } else {
        res.status(404).json({ error: "Shift not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching shift" });
    }
  }

  // Create shift
  public async createShift(req: Request, res: Response): Promise<void> {
    const { name, responsible_id, date, start_time, end_time, status } = req.body;

    try {
      const userExist = await User.findOne({
        where: {
          id: responsible_id,
          is_active: "ACTIVE",
        },
      });

      if (!userExist) {
        res.status(404).json({ error: "Responsible user not found or inactive" });
        return;
      }

      const body: ShiftI = {
        name,
        responsible_id,
        date,
        start_time,
        end_time,
        status,
      };

      const newShift = await Shift.create({ ...body });
      res.status(201).json(newShift);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update shift
  public async updateShift(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);
    const { name, responsible_id, date, start_time, end_time, status } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const shiftExist = await Shift.findByPk(id);

      if (!shiftExist) {
        res.status(404).json({ error: "Shift not found" });
        return;
      }

      const userExist = await User.findOne({
        where: {
          id: responsible_id,
          is_active: "ACTIVE",
        },
      });

      if (!userExist) {
        res.status(404).json({ error: "Responsible user not found or inactive" });
        return;
      }

      const body: ShiftI = {
        name,
        responsible_id,
        date,
        start_time,
        end_time,
        status,
      };

      await shiftExist.update(body);
      res.status(200).json(shiftExist);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete shift physically
  public async deleteShift(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const shift = await Shift.findByPk(id);

      if (shift) {
        await shift.destroy();
        res.status(200).json({ message: "Shift deleted successfully" });
      } else {
        res.status(404).json({ error: "Shift not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting shift" });
    }
  }

  // Logical delete
  public async deleteShiftAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const shift = await Shift.findByPk(id);

      if (shift) {
        await shift.update({ status: "CANCELLED" });
        res.status(200).json({ message: "Shift marked as cancelled" });
      } else {
        res.status(404).json({ error: "Shift not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating shift" });
    }
  }

  // Get active users for frontend select
  public async getActiveUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await User.findAll({
        where: { is_active: "ACTIVE" },
        attributes: ["id", "username", "email"],
      });

      res.status(200).json({ users });
    } catch (error) {
      res.status(500).json({ error: "Error fetching active users" });
    }
  }
}