import { Request, Response } from "express";
import { Payment, PaymentI } from "../models/Payment";
import { Ticket } from "../models/Ticket";
import { Subscription } from "../models/Subscription";
import { User } from "../models/authorization/User";

export class PaymentController {

  // Get all payments
  public async getAllPayments(req: Request, res: Response): Promise<void> {
    try {
      const payments: PaymentI[] = await Payment.findAll({
        include: [
          {
            model: Ticket,
            required: false,
          },
          {
            model: Subscription,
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

      res.status(200).json({ payments });
    } catch (error) {
      res.status(500).json({ error: "Error fetching payments" });
    }
  }

  // Get payment by ID
  public async getPaymentById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const payment = await Payment.findOne({
        where: { id },
        include: [
          { model: Ticket, required: false },
          { model: Subscription, required: false },
          {
            model: User,
            where: { is_active: "ACTIVE" },
            required: false,
            attributes: ["id", "username", "email"],
          },
        ],
      });

      if (payment) {
        res.status(200).json({ payment });
      } else {
        res.status(404).json({ error: "Payment not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching payment" });
    }
  }

  // Create payment
  public async createPayment(req: Request, res: Response): Promise<void> {
    const { ticket_id, subscription_id, method, amount, date, reference, responsible_id, status } = req.body;

    try {
      // 🔴 VALIDAR ticket o subscription (solo uno)
      if (!ticket_id && !subscription_id) {
        res.status(400).json({ error: "Payment must be related to a ticket or a subscription" });
        return;
      }

      if (ticket_id && subscription_id) {
        res.status(400).json({ error: "Payment cannot have both ticket and subscription" });
        return;
      }

      // 🔵 VALIDAR ticket
      if (ticket_id) {
        const ticketExist = await Ticket.findByPk(ticket_id);
        if (!ticketExist) {
          res.status(404).json({ error: "Ticket not found" });
          return;
        }
      }

      // 🔵 VALIDAR subscription
      if (subscription_id) {
        const subscriptionExist = await Subscription.findByPk(subscription_id);
        if (!subscriptionExist) {
          res.status(404).json({ error: "Subscription not found" });
          return;
        }
      }

      // 🔵 VALIDAR usuario
      const userExist = await User.findOne({
        where: {
          id: responsible_id,
          is_active: "ACTIVE",
        },
      });

      if (!userExist) {
        res.status(404).json({ error: "User not found or inactive" });
        return;
      }

      const body: PaymentI = {
        ticket_id,
        subscription_id,
        method,
        amount,
        date,
        reference,
        responsible_id,
        status,
      };

      const newPayment = await Payment.create({ ...body });
      res.status(201).json(newPayment);

    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  
  public async deletePayment(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const payment = await Payment.findByPk(id);

      if (payment) {
        await payment.destroy();
        res.status(200).json({ message: "Payment deleted successfully" });
      } else {
        res.status(404).json({ error: "Payment not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting payment" });
    }
  }

 
  public async deletePaymentAdv(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const payment = await Payment.findByPk(id);

      if (payment) {
        await payment.update({ status: "CANCELLED" });
        res.status(200).json({ message: "Payment marked as cancelled" });
      } else {
        res.status(404).json({ error: "Payment not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error updating payment" });
    }
  }

  
  public async getTickets(req: Request, res: Response): Promise<void> {
    try {
      const tickets = await Ticket.findAll({
        attributes: ["id", "code", "status"],
      });

      res.status(200).json({ tickets });
    } catch (error) {
      res.status(500).json({ error: "Error fetching tickets" });
    }
  }

 
  public async getSubscriptions(req: Request, res: Response): Promise<void> {
    try {
      const subscriptions = await Subscription.findAll({
        attributes: ["id", "start_date", "end_date", "status"],
      });

      res.status(200).json({ subscriptions });
    } catch (error) {
      res.status(500).json({ error: "Error fetching subscriptions" });
    }
  }


  public async getActiveUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await User.findAll({
        where: { is_active: "ACTIVE" },
        attributes: ["id", "username", "email"],
      });

      res.status(200).json({ users });
    } catch (error) {
      res.status(500).json({ error: "Error fetching users" });
    }
  }
}