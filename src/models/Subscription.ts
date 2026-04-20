import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Client } from "./Client";
import { Vehicle } from "./Vehicle";
import { Payment } from "./Payment";

export interface SubscriptionI {
  id?: number;
  client_id: number;
  vehicle_id: number;
  tariff_id: number;
  start_date: Date;
  end_date: Date;
  amount: number;
  status: "ACTIVE" | "EXPIRED" | "CANCELLED";
  created_at?: Date;
  updated_at?: Date;
}

export class Subscription extends Model {
  public id!: number;
  public client_id!: number;
  public vehicle_id!: number;
  public tariff_id!: number;
  public start_date!: Date;
  public end_date!: Date;
  public amount!: number;
  public status!: "ACTIVE" | "EXPIRED" | "CANCELLED";
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Subscription.init(
  {
    client_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Client is required" },
      },
    },
    vehicle_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Vehicle is required" },
      },
    },
    tariff_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Tariff is required" },
      },
    },
    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Start date is required" },
      },
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        notEmpty: { msg: "End date is required" },
      },
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: { msg: "Amount must be a valid number" },
        min: 0,
      },
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "EXPIRED", "CANCELLED"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    modelName: "Subscription",
    tableName: "subscriptions",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

Client.hasMany(Subscription, {
  foreignKey: "client_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Subscription.belongsTo(Client, {
  foreignKey: "client_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Vehicle.hasMany(Subscription, {
  foreignKey: "vehicle_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Subscription.belongsTo(Vehicle, {
  foreignKey: "vehicle_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Subscription.hasMany(Payment, {
  foreignKey: "subscription_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Payment.belongsTo(Subscription, {
  foreignKey: "subscription_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});