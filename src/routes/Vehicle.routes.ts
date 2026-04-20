import { Application } from "express";
import { VehicleController } from "../controllers/Vehicle.controller";

export class VehicleRoutes {
  public vehicleController: VehicleController = new VehicleController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/vehicles")
      .get(this.vehicleController.getAllVehicles)
      .post(this.vehicleController.createVehicle);

    app.route("/api/vehicles/:id")
      .get(this.vehicleController.getVehicleById)
      .patch(this.vehicleController.updateVehicle)
      .delete(this.vehicleController.deleteVehicle);

    app.route("/api/vehicles/:id/logic")
      .delete(this.vehicleController.deleteVehicleAdv);

    // Dropdowns
    app.route("/api/vehicles/clients/active")
      .get(this.vehicleController.getActiveClients);

    // ================== PROTECTED ROUTES ==================
  }
}