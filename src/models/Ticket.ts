import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Client } from "./Client";
import { Vehicle } from "./Vehicle";


export interface TicketI {
  id?: number;
  code: string;
  client_id: number;
  vehicle_id: number;
  tariff_id: number;
  shift_id?: number;
  space_id?: number;
  entry_date: Date;
  exit_date?: Date;
  total_time_minutes?: number;
  total: number;
  status: "ACTIVE" | "CLOSED" | "CANCELLED";
  created_at?: Date;
  updated_at?: Date;
}

export class Ticket extends Model {
  public id!: number;
  public code!: string;
  public client_id!: number;
  public vehicle_id!: number;
  public tariff_id!: number;
  public shift_id!: number;
  public space_id!: number;
  public entry_date!: Date;
  public exit_date!: Date;
  public total_time_minutes!: number;
  public total!: number;
  public status!: "ACTIVE" | "CLOSED" | "CANCELLED";
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Ticket.init(
  {
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: "Code cannot be empty" },
      },
    },
    client_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    vehicle_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    tariff_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    shift_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    space_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    entry_date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    exit_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    total_time_minutes: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "CLOSED", "CANCELLED"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    modelName: "Ticket",
    tableName: "tickets",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

// Client
Client.hasMany(Ticket, {
  foreignKey: "client_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Ticket.belongsTo(Client, {
  foreignKey: "client_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

// Vehicle
Vehicle.hasMany(Ticket, {
  foreignKey: "vehicle_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Ticket.belongsTo(Vehicle, {
  foreignKey: "vehicle_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});


