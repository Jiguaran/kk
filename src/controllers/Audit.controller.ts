import { Request, Response } from "express";
import { Audit, AuditI } from "../models/Audit";
import { User } from "../models/authorization/User";

export class AuditController {

  // Get all audits including user info
  public async getAllAudits(req: Request, res: Response): Promise<void> {
    try {
      const audits: AuditI[] = await Audit.findAll({
        include: [
          {
            model: User,
            where: { is_active: "ACTIVE" },
            required: false,
            attributes: ["id", "username", "email"],
          },
        ],
      });

      res.status(200).json({ audits });
    } catch (error) {
      res.status(500).json({ error: "Error fetching audits" });
    }
  }

  // Get audit by ID
  public async getAuditById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: "Invalid ID" });
        return;
      }

      const audit = await Audit.findOne({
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

      if (audit) {
        res.status(200).json({ audit });
      } else {
        res.status(404).json({ error: "Audit not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error fetching audit" });
    }
  }

  // Create audit
  public async createAudit(req: Request, res: Response): Promise<void> {
    const { user_id, table, record_id, action, date, detail } = req.body;

    try {
      const userExist = await User.findOne({
        where: {
          id: user_id,
          is_active: "ACTIVE",
        },
      });

      if (!userExist) {
        res.status(404).json({ error: "User not found or inactive" });
        return;
      }

      const body: AuditI = {
        user_id,
        table,
        record_id,
        action,
        date,
        detail,
      };

      const newAudit = await Audit.create({ ...body });
      res.status(201).json(newAudit);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete audit physically
  public async deleteAudit(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id as string);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    try {
      const audit = await Audit.findByPk(id);

      if (audit) {
        await audit.destroy();
        res.status(200).json({ message: "Audit deleted successfully" });
      } else {
        res.status(404).json({ error: "Audit not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting audit" });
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
      res.status(500).json({ error: "Error fetching active users" });
    }
  }
}