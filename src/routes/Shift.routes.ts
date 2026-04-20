import { Application } from "express";
import { ShiftController } from "../controllers/Shift.controller";

export class ShiftRoutes {
  public shiftController: ShiftController = new ShiftController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/shifts")
      .get(this.shiftController.getAllShifts)
      .post(this.shiftController.createShift);

    app.route("/api/shifts/:id")
      .get(this.shiftController.getShiftById)
      .patch(this.shiftController.updateShift)
      .delete(this.shiftController.deleteShift);

    app.route("/api/shifts/:id/logic")
      .delete(this.shiftController.deleteShiftAdv);

    // Dropdown (usuarios activos)
    app.route("/api/shifts/users/active")
      .get(this.shiftController.getActiveUsers);

    // ================== PROTECTED ROUTES ==================
  }
}