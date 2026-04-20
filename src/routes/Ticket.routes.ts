import { Application } from "express";
import { TicketController } from "../controllers/Ticket.controller";

export class TicketRoutes {
  public ticketController: TicketController = new TicketController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/tickets")
      .get(this.ticketController.getAllTickets)
      .post(this.ticketController.createTicket);

    app.route("/api/tickets/:id")
      .get(this.ticketController.getTicketById)
      .patch(this.ticketController.updateTicket)
      .delete(this.ticketController.deleteTicket);

    app.route("/api/tickets/:id/logic")
      .delete(this.ticketController.deleteTicketAdv);

    // DROPDOWNS

    app.route("/api/tickets/clients/active")
      .get(this.ticketController.getActiveClients);

    app.route("/api/tickets/vehicles/active")
      .get(this.ticketController.getActiveVehicles);

    app.route("/api/tickets/tariffs/active")
      .get(this.ticketController.getActiveTariffs);

    app.route("/api/tickets/shifts")
      .get(this.ticketController.getShifts);

    app.route("/api/tickets/spaces/available")
      .get(this.ticketController.getAvailableSpaces);

    // ================== PROTECTED ROUTES ==================
  }
}