import { Application } from "express";
import { ClientController } from "../controllers/Client.controller";

export class ClientRoutes {
  public clientController: ClientController = new ClientController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/clients")
      .get(this.clientController.getAllClients)
      .post(this.clientController.createClient);

    app.route("/api/clients/:id")
      .get(this.clientController.getClientById)
      .patch(this.clientController.updateClient)
      .delete(this.clientController.deleteClient);

    app.route("/api/clients/:id/logic")
      .delete(this.clientController.deleteClientAdv);

    // ================== PROTECTED ROUTES ==================
    // (Aquí puedes agregar middleware después)
  }
}