import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Ticket } from "./Ticket";
import { User } from "./authorization/User";

export interface MovementI {
  id?: number;
  ticket_id: number;
  movement_type: "ENTRY" | "EXIT";
  date_time: Date;
  responsible_id: number;
  observation?: string;
  status: "VALID" | "CANCELLED";
  created_at?: Date;
  updated_at?: Date;
}

export class Movement extends Model {
  public id!: number;
  public ticket_id!: number;
  public movement_type!: "ENTRY" | "EXIT";
  public date_time!: Date;
  public responsible_id!: number;
  public observation!: string;
  public status!: "VALID" | "CANCELLED";
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Movement.init(
  {
    ticket_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Ticket is required" },
      },
    },
    movement_type: {
      type: DataTypes.ENUM("ENTRY", "EXIT"),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Movement type is required" },
      },
    },
    date_time: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Date and time are required" },
      },
    },
    responsible_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Responsible user is required" },
      },
    },
    observation: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("VALID", "CANCELLED"),
      defaultValue: "VALID",
    },
  },
  {
    sequelize,
    modelName: "Movement",
    tableName: "movements",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

Ticket.hasMany(Movement, {
  foreignKey: "ticket_id",
  sourceKey: "id",
});

Movement.belongsTo(Ticket, {
  foreignKey: "ticket_id",
  targetKey: "id",
});

User.hasMany(Movement, {
  foreignKey: "responsible_id",
  sourceKey: "id",
});

Movement.belongsTo(User, {
  foreignKey: "responsible_id",
  targetKey: "id",
});

