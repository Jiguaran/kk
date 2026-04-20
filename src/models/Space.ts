import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Ticket } from "./Ticket";

export interface SpaceI {
  id?: number;
  code: string;
  vehicle_type: "CAR" | "MOTORCYCLE" | "BICYCLE" | "OTHER";
  location: string;
  description: string;
  status: "AVAILABLE" | "OCCUPIED" | "INACTIVE";
  created_at?: Date;
  updated_at?: Date;
}

export class Space extends Model {
  public id!: number;
  public code!: string;
  public vehicle_type!: "CAR" | "MOTORCYCLE" | "BICYCLE" | "OTHER";
  public location!: string;
  public description!: string;
  public status!: "AVAILABLE" | "OCCUPIED" | "INACTIVE";
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Space.init(
  {
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: "Code cannot be empty" },
      },
    },
    vehicle_type: {
      type: DataTypes.ENUM("CAR", "MOTORCYCLE", "BICYCLE", "OTHER"),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Vehicle type is required" },
      },
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Location cannot be empty" },
      },
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("AVAILABLE", "OCCUPIED", "INACTIVE"),
      defaultValue: "AVAILABLE",
    },
  },
  {
    sequelize,
    modelName: "Space",
    tableName: "spaces",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }

);

 Space.hasMany(Ticket, {
  foreignKey: "space_id",
  sourceKey: "id",
  onDelete: "SET NULL",
  onUpdate: "CASCADE",
});

Ticket.belongsTo(Space, {
  foreignKey: "space_id",
  targetKey: "id",
  onDelete: "SET NULL",
  onUpdate: "CASCADE",
});