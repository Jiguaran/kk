import { Request, Response } from "express";
import { Vehicle, VehicleI } from "../models/Vehicle";
import { Client } from "../models/Client";

export class VehicleController {
  // Get all vehicles with status "ACTIVE" including active client
  public async getAllVehicles(req: Request, res: Response): Promise<void> {
    try {
      const vehicles: VehicleI[] = await Vehicle.findAll({
        where: { status: "ACTIVE" },
        include: [
          {
            model: Client,
            where: { status: "ACTIVE" },
            required: false,
          },
        ],
      });

      res.status(200).json({ vehicles });
    } catch (error) {
      res.status(500).json({ error: "Error fetching vehicles" });
    }
  }

  // Get a vehicle by ID including active client
  public async getVehicleById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const vehicle = await Vehicle.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
        include: [
          {
            model: Client,
            where: { status: "ACTIVE" },
            required: false,
          },
        ],
      });

      if (vehicle) {
        res.status(200).json({ vehicle });
      } else {
        res.status(404).json({ error: "Vehicle not found or inactive" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching vehicle" });
    }
  }

  // Create a new vehicle
  public async createVehicle(req: Request, res: Response): Promise<void> {
    const { client_id, plate, type, brand, model, color, description, status } = req.body;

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

      const body: VehicleI = {
        client_id,
        plate,
        type,
        brand,
        model,
        color,
        description,
        status,
      };

      const newVehicle = await Vehicle.create({ ...body });
      res.status(201).json(newVehicle);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update a vehicle
  public async updateVehicle(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);
    const { client_id, plate, type, brand, model, color, description, status } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const vehicleExist = await Vehicle.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
      });

      if (!vehicleExist) {
        res.status(404).json({ error: "Vehicle not found or inactive" });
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

      const body: VehicleI = {
        client_id,
        plate,
        type,
        brand,
        model,
        color,
        description,
        status,
      };

      await vehicleExist.update(body);
      res.status(200).json(vehicleExist);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete a vehicle physically
  public async deleteVehicle(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const vehicleToDelete = await Vehicle.findByPk(id);

      if (vehicleToDelete) {
        await vehicleToDelete.destroy();
        res.status(200).json({ message: "Vehicle deleted successfully" });
      } else {
        res.status(404).json({ error: "Vehicle not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting vehicle" });
    }
  }

  // Delete a vehicle logically (change status to "INACTIVE")
  public async deleteVehicleAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const vehicleToUpdate = await Vehicle.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
      });

      if (vehicleToUpdate) {
        await vehicleToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Vehicle marked as inactive" });
      } else {
        res.status(404).json({ error: "Vehicle not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking vehicle as inactive" });
    }
  }

  // Get all active clients for vehicle forms
  public async getActiveClients(req: Request, res: Response): Promise<void> {
    try {
      const clients = await Client.findAll({
        where: { status: "ACTIVE" },
        attributes: ["id", "name", "document_type", "document_number", "email", "phone"],
      });

      res.status(200).json({ clients });
    } catch (error) {
      res.status(500).json({ error: "Error fetching active clients" });
    }
  }
}