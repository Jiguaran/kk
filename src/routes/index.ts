import { Router } from "express";

import { ClientRoutes } from "./Client.routes";
import { VehicleRoutes } from "./Vehicle.routes";
import { TariffRoutes } from "./Tariff.routes";
import { SpaceRoutes } from "./Space.routes";
import { ShiftRoutes } from "./Shift.routes";
import { SubscriptionRoutes } from "./Subscription.routes";
import { PaymentRoutes } from "./Payment.routes";
import { MovementRoutes } from "./Movements.routes";
import { AuditRoutes } from "./Audit.routes";
import { TicketRoutes } from "./Ticket.routes";
import { AuthRoutes } from "./authorization/auth"; // Add this import

import { UserRoutes } from "./authorization/user";
import { RoleRoutes } from "./authorization/role";
import { RoleUserRoutes } from "./authorization/role_user";
import { RefreshTokenRoutes } from "./authorization/refresh_token";
import { ResourceRoutes } from "./authorization/resource"; // Import ResourceRoutes
import { ResourceRoleRoutes } from "./authorization/resourceRole"; // Import ResourceRoleRoutes

export class Routes {
  public clientRoutes: ClientRoutes = new ClientRoutes();
  public vehicleRoutes: VehicleRoutes = new VehicleRoutes();
  public tariffRoutes: TariffRoutes = new TariffRoutes();
  public spaceRoutes: SpaceRoutes = new SpaceRoutes();
  public shiftRoutes: ShiftRoutes = new ShiftRoutes();
  public subscriptionRoutes: SubscriptionRoutes = new SubscriptionRoutes();
  public paymentRoutes: PaymentRoutes = new PaymentRoutes();
  public movementRoutes: MovementRoutes = new MovementRoutes();
  public auditRoutes: AuditRoutes = new AuditRoutes();
  public ticketRoutes: TicketRoutes = new TicketRoutes();

  public authRoutes: AuthRoutes = new AuthRoutes(); // Add this line

  public userRoutes: UserRoutes = new UserRoutes();
  public roleRoutes: RoleRoutes = new RoleRoutes();
  public roleUserRoutes: RoleUserRoutes = new RoleUserRoutes();
  public refreshTokenRoutes: RefreshTokenRoutes = new RefreshTokenRoutes();
  public resourceRoutes: ResourceRoutes = new ResourceRoutes(); // Add ResourceRoutes
  public resourceRoleRoutes: ResourceRoleRoutes = new ResourceRoleRoutes(); // Add ResourceRoutes
}