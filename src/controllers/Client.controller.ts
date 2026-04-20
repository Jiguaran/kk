import { Request, Response } from "express";
import { Client, ClientI } from "../models/Client";

export class ClientController {
  // Get all clients with status "ACTIVE"
  public async getAllClients(req: Request, res: Response): Promise<void> {
    try {
      const clients: ClientI[] = await Client.findAll({
        where: { status: "ACTIVE" },
      });
      res.status(200).json({ clients });
    } catch (error) {
      res.status(500).json({ error: "Error fetching clients" });
    }
  }

  // Get a client by ID
  public async getClientById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const client = await Client.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
      });

      if (client) {
        res.status(200).json({ client });
      } else {
        res.status(404).json({ error: "Client not found or inactive" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching client" });
    }
  }

  // Create a new client
  public async createClient(req: Request, res: Response): Promise<void> {
    const { document_type, document_number, name, phone, email, status } = req.body;

    try {
      const body: ClientI = {
        document_type,
        document_number,
        name,
        phone,
        email,
        status,
      };

      const newClient = await Client.create({ ...body });
      res.status(201).json(newClient);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update a client
  public async updateClient(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);
    const { document_type, document_number, name, phone, email, status } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const body: ClientI = {
        document_type,
        document_number,
        name,
        phone,
        email,
        status,
      };

      const clientExist = await Client.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
      });

      if (clientExist) {
        await clientExist.update(body);
        res.status(200).json(clientExist);
      } else {
        res.status(404).json({ error: "Client not found or inactive" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete a client physically
  public async deleteClient(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const clientToDelete = await Client.findByPk(id);

      if (clientToDelete) {
        await clientToDelete.destroy();
        res.status(200).json({ message: "Client deleted successfully" });
      } else {
        res.status(404).json({ error: "Client not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting client" });
    }
  }

  // Delete a client logically (change status to "INACTIVE")
  public async deleteClientAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const clientToUpdate = await Client.findOne({
        where: {
          id,
          status: "ACTIVE",
        },
      });

      if (clientToUpdate) {
        await clientToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Client marked as inactive" });
      } else {
        res.status(404).json({ error: "Client not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking client as inactive" });
    }
  }
}