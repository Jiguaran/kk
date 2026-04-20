import { Request, Response } from "express";
import { Movement, MovementI } from "../models/Movement";
import { Ticket } from "../models/Ticket";
import { User } from "../models/authorization/User";

export class MovementController {
  // Get all movements including ticket and active responsible user
  public async getAllMovements(req: Request, res: Response): Promise<void> {
    try {
      const movements: MovementI[] = await Movement.findAll({
        where: { status: "VALID" },
        include: [
          {
            model: Ticket,
            required: false,
          },
          {
            model: User,
            where: { is_active: "ACTIVE" },
            required: false,
            attributes: ["id", "username", "email"],
          },
        ],
      });

      res.status(200).json({ movements });
    } catch (error) {
      res.status(500).json({ error: "Error fetching movements" });
    }
  }

  // Get a movement by ID including ticket and active responsible user
  public async getMovementById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const movement = await Movement.findOne({
        where: {
          id,
          status: "VALID",
        },
        include: [
          {
            model: Ticket,
            required: false,
          },
          {
            model: User,
            where: { is_active: "ACTIVE" },
            required: false,
            attributes: ["id", "username", "email"],
          },
        ],
      });

      if (movement) {
        res.status(200).json({ movement });
      } else {
        res.status(404).json({ error: "Movement not found or cancelled" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching movement" });
    }
  }

  // Create a new movement
  public async createMovement(req: Request, res: Response): Promise<void> {
    const { ticket_id, movement_type, date_time, responsible_id, observation, status } = req.body;

    try {
      const ticketExist = await Ticket.findOne({
        where: {
          id: ticket_id,
        },
      });

      if (!ticketExist) {
        res.status(404).json({ error: "Ticket not found" });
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

      const body: MovementI = {
        ticket_id,
        movement_type,
        date_time,
        responsible_id,
        observation,
        status,
      };

      const newMovement = await Movement.create({ ...body });
      res.status(201).json(newMovement);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update a movement
  public async updateMovement(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);
    const { ticket_id, movement_type, date_time, responsible_id, observation, status } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const movementExist = await Movement.findOne({
        where: {
          id,
          status: "VALID",
        },
      });

      if (!movementExist) {
        res.status(404).json({ error: "Movement not found or cancelled" });
        return;
      }

      const ticketExist = await Ticket.findOne({
        where: {
          id: ticket_id,
        },
      });

      if (!ticketExist) {
        res.status(404).json({ error: "Ticket not found" });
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

      const body: MovementI = {
        ticket_id,
        movement_type,
        date_time,
        responsible_id,
        observation,
        status,
      };

      await movementExist.update(body);
      res.status(200).json(movementExist);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete a movement physically
  public async deleteMovement(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const movementToDelete = await Movement.findByPk(id);

      if (movementToDelete) {
        await movementToDelete.destroy();
        res.status(200).json({ message: "Movement deleted successfully" });
      } else {
        res.status(404).json({ error: "Movement not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting movement" });
    }
  }

  // Logical delete a movement (change status to "CANCELLED")
  public async deleteMovementAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const movementToUpdate = await Movement.findOne({
        where: {
          id,
          status: "VALID",
        },
      });

      if (movementToUpdate) {
        await movementToUpdate.update({ status: "CANCELLED" });
        res.status(200).json({ message: "Movement marked as cancelled" });
      } else {
        res.status(404).json({ error: "Movement not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking movement as cancelled" });
    }
  }

  // Get tickets for frontend select
  public async getAvailableTickets(req: Request, res: Response): Promise<void> {
    try {
      const tickets = await Ticket.findAll({
        attributes: ["id", "code", "status", "entry_date", "exit_date"],
      });

      res.status(200).json({ tickets });
    } catch (error) {
      res.status(500).json({ error: "Error fetching tickets" });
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