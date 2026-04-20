import { Request, Response } from "express";
import { Ticket, TicketI } from "../models/Ticket";
import { Client } from "../models/Client";
import { Vehicle } from "../models/Vehicle";
import { Tariff } from "../models/Tariff";
import { Shift } from "../models/Shift";
import { Space } from "../models/Space";

export class TicketController {
  // Get all tickets with related data
  public async getAllTickets(req: Request, res: Response): Promise<void> {
    try {
      const tickets = await Ticket.findAll({
        include: [
          {
            model: Client,
            where: { status: "ACTIVE" },
            required: false,
            attributes: ["id", "name", "document_number"],
          },
          {
            model: Vehicle,
            where: { status: "ACTIVE" },
            required: false,
            attributes: ["id", "plate", "type", "brand", "model"],
          },
          {
            model: Tariff,
            where: { status: "ACTIVE" },
            required: false,
            attributes: ["id", "name", "vehicle_type", "modality", "amount"],
          },
          {
            model: Shift,
            required: false,
            attributes: ["id", "name", "date", "start_time", "end_time", "status"],
          },
          {
            model: Space,
            required: false,
            attributes: ["id", "code", "vehicle_type", "location", "status"],
          },
        ],
      });

      res.status(200).json({ tickets });
    } catch (error) {
      res.status(500).json({ error: "Error fetching tickets" });
    }
  }

  // Get ticket by ID
  public async getTicketById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const ticket = await Ticket.findOne({
        where: { id },
        include: [
          {
            model: Client,
            attributes: ["id", "name", "document_number"],
          },
          {
            model: Vehicle,
            attributes: ["id", "plate", "type", "brand", "model"],
          },
          {
            model: Tariff,
            attributes: ["id", "name", "vehicle_type", "modality", "amount"],
          },
          {
            model: Shift,
            required: false,
            attributes: ["id", "name", "date", "start_time", "end_time", "status"],
          },
          {
            model: Space,
            required: false,
            attributes: ["id", "code", "vehicle_type", "location", "status"],
          },
        ],
      });

      if (ticket) {
        res.status(200).json({ ticket });
      } else {
        res.status(404).json({ error: "Ticket not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching ticket" });
    }
  }

  // Create ticket
  public async createTicket(req: Request, res: Response): Promise<void> {
    const {
      code,
      client_id,
      vehicle_id,
      tariff_id,
      shift_id,
      space_id,
      entry_date,
      exit_date,
      total_time_minutes,
      total,
      status,
    } = req.body;

    try {
      const clientExist = await Client.findOne({
        where: {
          id: client_id,
          status: "ACTIVE",
        },
      });

      if (!clientExist) {
        res.status(404).json({ error: "Client not found or inactive" });
        return;
      }

      const vehicleExist = await Vehicle.findOne({
        where: {
          id: vehicle_id,
          status: "ACTIVE",
        },
      });

      if (!vehicleExist) {
        res.status(404).json({ error: "Vehicle not found or inactive" });
        return;
      }

      if (vehicleExist.client_id !== client_id) {
        res.status(400).json({ error: "Vehicle does not belong to the selected client" });
        return;
      }

      const tariffExist = await Tariff.findOne({
        where: {
          id: tariff_id,
          status: "ACTIVE",
        },
      });

      if (!tariffExist) {
        res.status(404).json({ error: "Tariff not found or inactive" });
        return;
      }

      if (tariffExist.vehicle_type !== vehicleExist.type) {
        res.status(400).json({ error: "Tariff does not match vehicle type" });
        return;
      }

      if (shift_id) {
        const shiftExist = await Shift.findByPk(shift_id);

        if (!shiftExist) {
          res.status(404).json({ error: "Shift not found" });
          return;
        }
      }

      if (space_id) {
        const spaceExist = await Space.findOne({
          where: {
            id: space_id,
            status: "AVAILABLE",
          },
        });

        if (!spaceExist) {
          res.status(404).json({ error: "Space not found or not available" });
          return;
        }

        if (spaceExist.vehicle_type !== vehicleExist.type) {
          res.status(400).json({ error: "Space does not match vehicle type" });
          return;
        }
      }

      const body: TicketI = {
        code,
        client_id,
        vehicle_id,
        tariff_id,
        shift_id,
        space_id,
        entry_date,
        exit_date,
        total_time_minutes,
        total,
        status,
      };

      const newTicket = await Ticket.create({ ...body });

      if (space_id) {
        const space = await Space.findByPk(space_id);
        if (space) {
          await space.update({ status: "OCCUPIED" });
        }
      }

      res.status(201).json(newTicket);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update ticket
  public async updateTicket(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);
    const {
      code,
      client_id,
      vehicle_id,
      tariff_id,
      shift_id,
      space_id,
      entry_date,
      exit_date,
      total_time_minutes,
      total,
      status,
    } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const ticketExist = await Ticket.findByPk(id);

      if (!ticketExist) {
        res.status(404).json({ error: "Ticket not found" });
        return;
      }

      const clientExist = await Client.findOne({
        where: {
          id: client_id,
          status: "ACTIVE",
        },
      });

      if (!clientExist) {
        res.status(404).json({ error: "Client not found or inactive" });
        return;
      }

      const vehicleExist = await Vehicle.findOne({
        where: {
          id: vehicle_id,
          status: "ACTIVE",
        },
      });

      if (!vehicleExist) {
        res.status(404).json({ error: "Vehicle not found or inactive" });
        return;
      }

      if (vehicleExist.client_id !== client_id) {
        res.status(400).json({ error: "Vehicle does not belong to the selected client" });
        return;
      }

      const tariffExist = await Tariff.findOne({
        where: {
          id: tariff_id,
          status: "ACTIVE",
        },
      });

      if (!tariffExist) {
        res.status(404).json({ error: "Tariff not found or inactive" });
        return;
      }

      if (tariffExist.vehicle_type !== vehicleExist.type) {
        res.status(400).json({ error: "Tariff does not match vehicle type" });
        return;
      }

      if (shift_id) {
        const shiftExist = await Shift.findByPk(shift_id);

        if (!shiftExist) {
          res.status(404).json({ error: "Shift not found" });
          return;
        }
      }

      if (space_id) {
        const spaceExist = await Space.findByPk(space_id);

        if (!spaceExist) {
          res.status(404).json({ error: "Space not found" });
          return;
        }

        if (spaceExist.vehicle_type !== vehicleExist.type) {
          res.status(400).json({ error: "Space does not match vehicle type" });
          return;
        }
      }

      const body: TicketI = {
        code,
        client_id,
        vehicle_id,
        tariff_id,
        shift_id,
        space_id,
        entry_date,
        exit_date,
        total_time_minutes,
        total,
        status,
      };

      await ticketExist.update(body);
      res.status(200).json(ticketExist);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete ticket physically
  public async deleteTicket(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const ticket = await Ticket.findByPk(id);

      if (ticket) {
        if (ticket.space_id) {
          const space = await Space.findByPk(ticket.space_id);
          if (space) {
            await space.update({ status: "AVAILABLE" });
          }
        }

        await ticket.destroy();
        res.status(200).json({ message: "Ticket deleted successfully" });
      } else {
        res.status(404).json({ error: "Ticket not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting ticket" });
    }
  }

  // Logical delete
  public async deleteTicketAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const ticket = await Ticket.findByPk(id);

      if (ticket) {
        await ticket.update({ status: "CANCELLED" });

        if (ticket.space_id) {
          const space = await Space.findByPk(ticket.space_id);
          if (space) {
            await space.update({ status: "AVAILABLE" });
          }
        }

        res.status(200).json({ message: "Ticket marked as cancelled" });
      } else {
        res.status(404).json({ error: "Ticket not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating ticket" });
    }
  }

  // Get active clients for dropdown
  public async getActiveClients(req: Request, res: Response): Promise<void> {
    try {
      const clients = await Client.findAll({
        where: { status: "ACTIVE" },
        attributes: ["id", "name", "document_number"],
      });

      res.status(200).json({ clients });
    } catch (error) {
      res.status(500).json({ error: "Error fetching clients" });
    }
  }

  // Get active vehicles for dropdown
  public async getActiveVehicles(req: Request, res: Response): Promise<void> {
    try {
      const vehicles = await Vehicle.findAll({
        where: { status: "ACTIVE" },
        attributes: ["id", "plate", "type", "brand", "model", "client_id"],
      });

      res.status(200).json({ vehicles });
    } catch (error) {
      res.status(500).json({ error: "Error fetching vehicles" });
    }
  }

  // Get active tariffs for dropdown
  public async getActiveTariffs(req: Request, res: Response): Promise<void> {
    try {
      const tariffs = await Tariff.findAll({
        where: { status: "ACTIVE" },
        attributes: ["id", "name", "vehicle_type", "modality", "amount"],
      });

      res.status(200).json({ tariffs });
    } catch (error) {
      res.status(500).json({ error: "Error fetching tariffs" });
    }
  }

  // Get shifts for dropdown
  public async getShifts(req: Request, res: Response): Promise<void> {
    try {
      const shifts = await Shift.findAll({
        attributes: ["id", "name", "date", "start_time", "end_time", "status"],
      });

      res.status(200).json({ shifts });
    } catch (error) {
      res.status(500).json({ error: "Error fetching shifts" });
    }
  }

  // Get available spaces for dropdown
  public async getAvailableSpaces(req: Request, res: Response): Promise<void> {
    try {
      const spaces = await Space.findAll({
        where: { status: "AVAILABLE" },
        attributes: ["id", "code", "vehicle_type", "location"],
      });

      res.status(200).json({ spaces });
    } catch (error) {
      res.status(500).json({ error: "Error fetching available spaces" });
    }
  }
}