import { Application } from "express";
import { TariffController } from "../controllers/Tariff.controller";

export class TariffRoutes {
  public tariffController: TariffController = new TariffController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/tariffs")
      .get(this.tariffController.getAllTariffs)
      .post(this.tariffController.createTariff);

    app.route("/api/tariffs/:id")
      .get(this.tariffController.getTariffById)
      .patch(this.tariffController.updateTariff)
      .delete(this.tariffController.deleteTariff);

    app.route("/api/tariffs/:id/logic")
      .delete(this.tariffController.deleteTariffAdv);

    // ================== PROTECTED ROUTES ==================
  }
}