import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";

export interface VehicleI {
  id?: number;
  client_id: number;
  plate: string;
  type: "CAR" | "MOTORCYCLE" | "BICYCLE" | "OTHER";
  brand: string;
  model: string;
  color: string;
  description: string;
  status: "ACTIVE" | "INACTIVE";
  created_at?: Date;
  updated_at?: Date;
}

export class Vehicle extends Model {
  public id!: number;
  public client_id!: number;
  public plate!: string;
  public type!: "CAR" | "MOTORCYCLE" | "BICYCLE" | "OTHER";
  public brand!: string;
  public model!: string;
  public color!: string;
  public description!: string;
  public status!: "ACTIVE" | "INACTIVE";
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Vehicle.init(
  {
    client_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Client is required" },
      },
    },
    plate: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: "Plate cannot be empty" },
      },
    },
    type: {
      type: DataTypes.ENUM("CAR", "MOTORCYCLE", "BICYCLE", "OTHER"),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Vehicle type is required" },
      },
    },
    brand: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Brand cannot be empty" },
      },
    },
    model: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Model cannot be empty" },
      },
    },
    color: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Color cannot be empty" },
      },
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    modelName: "Vehicle",
    tableName: "vehicles",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);