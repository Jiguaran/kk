import { Application } from "express";
import { AuditController } from "../controllers/Audit.controller";

export class AuditRoutes {
  public auditController: AuditController = new AuditController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/audits")
      .get(this.auditController.getAllAudits)
      .post(this.auditController.createAudit);

    app.route("/api/audits/:id")
      .get(this.auditController.getAuditById)
      .delete(this.auditController.deleteAudit);

    app.route("/api/audits/users/active")
      .get(this.auditController.getActiveUsers);

    // ================== PROTECTED ROUTES ==================
    // (Aquí puedes agregar middleware después)
  }
}