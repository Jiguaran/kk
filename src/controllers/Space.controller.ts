import { Request, Response } from "express";
import { Space, SpaceI } from "../models/Space";

export class SpaceController {
  // Get all spaces excluding inactive ones
  public async getAllSpaces(req: Request, res: Response): Promise<void> {
    try {
      const spaces: SpaceI[] = await Space.findAll({
        where: {
          status: ["AVAILABLE", "OCCUPIED"],
        },
      });

      res.status(200).json({ spaces });
    } catch (error) {
      res.status(500).json({ error: "Error fetching spaces" });
    }
  }

  // Get a space by ID
  public async getSpaceById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const space = await Space.findOne({
        where: {
          id,
        },
      });

      if (space) {
        res.status(200).json({ space });
      } else {
        res.status(404).json({ error: "Space not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching space" });
    }
  }

  // Create a new space
  public async createSpace(req: Request, res: Response): Promise<void> {
    const { code, vehicle_type, location, description, status } = req.body;

    try {
      const body: SpaceI = {
        code,
        vehicle_type,
        location,
        description,
        status,
      };

      const newSpace = await Space.create({ ...body });
      res.status(201).json(newSpace);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update a space
  public async updateSpace(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);
    const { code, vehicle_type, location, description, status } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const spaceExist = await Space.findByPk(id);

      if (spaceExist) {
        const body: SpaceI = {
          code,
          vehicle_type,
          location,
          description,
          status,
        };

        await spaceExist.update(body);
        res.status(200).json(spaceExist);
      } else {
        res.status(404).json({ error: "Space not found" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete a space physically
  public async deleteSpace(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const spaceToDelete = await Space.findByPk(id);

      if (spaceToDelete) {
        await spaceToDelete.destroy();
        res.status(200).json({ message: "Space deleted successfully" });
      } else {
        res.status(404).json({ error: "Space not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting space" });
    }
  }

  // Delete a space logically (change status to "INACTIVE")
  public async deleteSpaceAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const spaceToUpdate = await Space.findByPk(id);

      if (spaceToUpdate) {
        await spaceToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Space marked as inactive" });
      } else {
        res.status(404).json({ error: "Space not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking space as inactive" });
    }
  }

  // Get only available spaces
  public async getAvailableSpaces(req: Request, res: Response): Promise<void> {
    try {
      const spaces: SpaceI[] = await Space.findAll({
        where: {
          status: "AVAILABLE",
        },
      });

      res.status(200).json({ spaces });
    } catch (error) {
      res.status(500).json({ error: "Error fetching available spaces" });
    }
  }
}