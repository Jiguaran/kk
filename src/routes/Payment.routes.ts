import { Application } from "express";
import { PaymentController } from "../controllers/Payment.controller";

export class PaymentRoutes {
  public paymentController: PaymentController = new PaymentController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/payments")
      .get(this.paymentController.getAllPayments)
      .post(this.paymentController.createPayment);

    app.route("/api/payments/:id")
      .get(this.paymentController.getPaymentById)
      .delete(this.paymentController.deletePayment);

    app.route("/api/payments/:id/logic")
      .delete(this.paymentController.deletePaymentAdv);

    // Dropdowns
    app.route("/api/payments/tickets")
      .get(this.paymentController.getTickets);

    app.route("/api/payments/subscriptions")
      .get(this.paymentController.getSubscriptions);

    app.route("/api/payments/users/active")
      .get(this.paymentController.getActiveUsers);

    // ================== PROTECTED ROUTES ==================
  }
}