import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Ticket } from "./Ticket";
import { User } from "./authorization/User";

export interface ShiftI {
  id?: number;
  name: string;
  responsible_id: number;
  date: Date;
  start_time: string;
  end_time: string;
  status: "SCHEDULED" | "IN_PROGRESS" | "FINISHED" | "CANCELLED";
  created_at?: Date;
  updated_at?: Date;
}

export class Shift extends Model {
  public id!: number;
  public name!: string;
  public responsible_id!: number;
  public date!: Date;
  public start_time!: string;
  public end_time!: string;
  public status!: "SCHEDULED" | "IN_PROGRESS" | "FINISHED" | "CANCELLED";
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Shift.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Name cannot be empty" },
      },
    },
    responsible_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Responsible user is required" },
      },
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Date is required" },
      },
    },
    start_time: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Start time is required" },
      },
    },
    end_time: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "End time is required" },
      },
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "SCHEDULED",
      validate: {
        isIn: {
          args: [["SCHEDULED", "IN_PROGRESS", "FINISHED", "CANCELLED"]],
          msg: "Invalid status",
        },
      },
    },
  },
  {
    sequelize,
    modelName: "Shift",
    tableName: "shifts",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

Shift.hasMany(Ticket, {
  foreignKey: "shift_id",
  sourceKey: "id",
  onDelete: "SET NULL",
  onUpdate: "CASCADE",
});

Ticket.belongsTo(Shift, {
  foreignKey: "shift_id",
  targetKey: "id",
  onDelete: "SET NULL",
  onUpdate: "CASCADE",
});

User.hasMany(Shift, {
  foreignKey: "responsible_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Shift.belongsTo(User, {
  foreignKey: "responsible_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});