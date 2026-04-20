import { Application } from "express";
import { SubscriptionController } from "../controllers/Subscription.controller";

export class SubscriptionRoutes {
  public subscriptionController: SubscriptionController = new SubscriptionController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/subscriptions")
      .get(this.subscriptionController.getAllSubscriptions)
      .post(this.subscriptionController.createSubscription);

    app.route("/api/subscriptions/:id")
      .get(this.subscriptionController.getSubscriptionById)
      .patch(this.subscriptionController.updateSubscription)
      .delete(this.subscriptionController.deleteSubscription);

    app.route("/api/subscriptions/:id/logic")
      .delete(this.subscriptionController.deleteSubscriptionAdv);

    // Dropdowns
    app.route("/api/subscriptions/clients/active")
      .get(this.subscriptionController.getActiveClients);

    app.route("/api/subscriptions/vehicles/active")
      .get(this.subscriptionController.getActiveVehicles);

    app.route("/api/subscriptions/tariffs/active")
      .get(this.subscriptionController.getActiveTariffs);

    // ================== PROTECTED ROUTES ==================
  }
}