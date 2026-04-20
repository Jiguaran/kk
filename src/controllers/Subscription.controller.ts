import { Request, Response } from "express";
import { Subscription, SubscriptionI } from "../models/Subscription";
import { Client } from "../models/Client";
import { Vehicle } from "../models/Vehicle";
import { Tariff } from "../models/Tariff";

export class SubscriptionController {
  // Get all subscriptions with related data
  public async getAllSubscriptions(req: Request, res: Response): Promise<void> {
    try {
      const subscriptions = await Subscription.findAll({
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
        ],
      });

      res.status(200).json({ subscriptions });
    } catch (error) {
      res.status(500).json({ error: "Error fetching subscriptions" });
    }
  }

  // Get subscription by ID
  public async getSubscriptionById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const subscription = await Subscription.findOne({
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
        ],
      });

      if (subscription) {
        res.status(200).json({ subscription });
      } else {
        res.status(404).json({ error: "Subscription not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching subscription" });
    }
  }

  // Create subscription
  public async createSubscription(req: Request, res: Response): Promise<void> {
    const { client_id, vehicle_id, tariff_id, start_date, end_date, amount, status } = req.body;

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

      const body: SubscriptionI = {
        client_id,
        vehicle_id,
        tariff_id,
        start_date,
        end_date,
        amount,
        status,
      };

      const newSubscription = await Subscription.create({ ...body });
      res.status(201).json(newSubscription);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Update subscription
  public async updateSubscription(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);
    const { client_id, vehicle_id, tariff_id, start_date, end_date, amount, status } = req.body;

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const subscriptionExist = await Subscription.findByPk(id);

      if (!subscriptionExist) {
        res.status(404).json({ error: "Subscription not found" });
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

      const body: SubscriptionI = {
        client_id,
        vehicle_id,
        tariff_id,
        start_date,
        end_date,
        amount,
        status,
      };

      await subscriptionExist.update(body);
      res.status(200).json(subscriptionExist);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete subscription physically
  public async deleteSubscription(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const subscription = await Subscription.findByPk(id);

      if (subscription) {
        await subscription.destroy();
        res.status(200).json({ message: "Subscription deleted successfully" });
      } else {
        res.status(404).json({ error: "Subscription not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting subscription" });
    }
  }

  // Logical delete
  public async deleteSubscriptionAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const subscription = await Subscription.findByPk(id);

      if (subscription) {
        await subscription.update({ status: "CANCELLED" });
        res.status(200).json({ message: "Subscription marked as cancelled" });
      } else {
        res.status(404).json({ error: "Subscription not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating subscription" });
    }
  }

  // Get active clients for frontend select
  public async getActiveClients(req: Request, res: Response): Promise<void> {
    try {
      const clients = await Client.findAll({
        where: { status: "ACTIVE" },
        attributes: ["id", "name", "document_number"],
      });

      res.status(200).json({ clients });
    } catch (error) {
      res.status(500).json({ error: "Error fetching active clients" });
    }
  }

  // Get active vehicles for frontend select
  public async getActiveVehicles(req: Request, res: Response): Promise<void> {
    try {
      const vehicles = await Vehicle.findAll({
        where: { status: "ACTIVE" },
        attributes: ["id", "plate", "type", "brand", "model", "client_id"],
      });

      res.status(200).json({ vehicles });
    } catch (error) {
      res.status(500).json({ error: "Error fetching active vehicles" });
    }
  }

  // Get active tariffs for frontend select
  public async getActiveTariffs(req: Request, res: Response): Promise<void> {
    try {
      const tariffs = await Tariff.findAll({
        where: { status: "ACTIVE" },
        attributes: ["id", "name", "vehicle_type", "modality", "amount"],
      });

      res.status(200).json({ tariffs });
    } catch (error) {
      res.status(500).json({ error: "Error fetching active tariffs" });
    }
  }
}