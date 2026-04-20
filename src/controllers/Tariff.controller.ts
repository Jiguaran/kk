import { Request, Response } from "express";
import { Tariff, TariffI } from "../models/Tariff";

export class TariffController {
  // Get all tariffs with status "ACTIVE"
  public async getAllTariffs(req: Request, res: Response): Promise<void> {
    try {
      const tariffs: TariffI[] = await Tariff.findAll({
        where: { status: "ACTIVE" },
      });

      res.status(200).json({ tariffs });
    } catch (error) {
      res.status(500).json({ error: "Error fetching tariffs" });
    }
  }

  // Get a tariff by ID
  public async getTariffById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const tariff = await Tariff.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
      });

      if (tariff) {
        res.status(200).json({ tariff });
      } else {
        res.status(404).json({ error: "Tariff not found or inactive" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching tariff" });
    }
  }

  // Create a new tariff
  public async createTariff(req: Request, res: Response): Promise<void> {
    const { name, vehicle_type, modality, amount, description, status } = req.body;

    try {
      const body: TariffI = {
        name,
        vehicle_type,
        modality,
        amount,
        description,
        status,
      };

      const newTariff = await Tariff.create({ ...body });
      res.status(201).json(newTariff);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update a tariff
  public async updateTariff(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);
    const { name, vehicle_type, modality, amount, description, status } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const tariffExist = await Tariff.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
      });

      if (tariffExist) {
        const body: TariffI = {
          name,
          vehicle_type,
          modality,
          amount,
          description,
          status,
        };

        await tariffExist.update(body);
        res.status(200).json(tariffExist);
      } else {
        res.status(404).json({ error: "Tariff not found or inactive" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete a tariff physically
  public async deleteTariff(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const tariffToDelete = await Tariff.findByPk(id);

      if (tariffToDelete) {
        await tariffToDelete.destroy();
        res.status(200).json({ message: "Tariff deleted successfully" });
      } else {
        res.status(404).json({ error: "Tariff not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting tariff" });
    }
  }

  // Delete a tariff logically (change status to "INACTIVE")
  public async deleteTariffAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const tariffToUpdate = await Tariff.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
      });

      if (tariffToUpdate) {
        await tariffToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Tariff marked as inactive" });
      } else {
        res.status(404).json({ error: "Tariff not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking tariff as inactive" });
    }
  }
}