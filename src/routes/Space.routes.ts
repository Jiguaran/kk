import { Application } from "express";
import { SpaceController } from "../controllers/Space.controller";

export class SpaceRoutes {
  public spaceController: SpaceController = new SpaceController();

  public routes(app: Application): void {
    // ================== PUBLIC ROUTES ==================

    app.route("/api/spaces")
      .get(this.spaceController.getAllSpaces)
      .post(this.spaceController.createSpace);

    app.route("/api/spaces/:id")
      .get(this.spaceController.getSpaceById)
      .patch(this.spaceController.updateSpace)
      .delete(this.spaceController.deleteSpace);

    app.route("/api/spaces/:id/logic")
      .delete(this.spaceController.deleteSpaceAdv);

    app.route("/api/spaces/available")
      .get(this.spaceController.getAvailableSpaces);

    // ================== PROTECTED ROUTES ==================
  }
}