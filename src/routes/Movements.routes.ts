import { Application } from "express";
import { MovementController } from "../controllers/Movements.controller";

export class MovementRoutes {
  public movementController: MovementController = new MovementController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/movements")
      .get(this.movementController.getAllMovements)
      .post(this.movementController.createMovement);

    app.route("/api/movements/:id")
      .get(this.movementController.getMovementById)
      .patch(this.movementController.updateMovement)
      .delete(this.movementController.deleteMovement);

    app.route("/api/movements/:id/logic")
      .delete(this.movementController.deleteMovementAdv);

    app.route("/api/movements/tickets")
      .get(this.movementController.getAvailableTickets);

    app.route("/api/movements/users/active")
      .get(this.movementController.getActiveUsers);

    // ================== PROTECTED ROUTES ==================
  }
}