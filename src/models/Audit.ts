import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { User } from "./authorization/User";

export interface AuditI {
  id?: number;
  user_id: number;
  table: string;
  record_id: number;
  action: "INSERT" | "UPDATE" | "DELETE";
  date: Date;
  detail?: string;
  created_at?: Date;
  updated_at?: Date;
}

export class Audit extends Model {
  public id!: number;
  public user_id!: number;
  public table!: string;
  public record_id!: number;
  public action!: "INSERT" | "UPDATE" | "DELETE";
  public date!: Date;
  public detail!: string;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Audit.init(
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "User is required" },
      },
    },
    table: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Table name is required" },
      },
    },
    record_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Record ID is required" },
      },
    },
    action: {
      type: DataTypes.ENUM("INSERT", "UPDATE", "DELETE"),
      allowNull: false,
      validate: {
        notEmpty: { msg: "Action is required" },
      },
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    detail: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Audit",
    tableName: "audits",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

User.hasMany(Audit, {
  foreignKey: "user_id",
  sourceKey: "id",
});

Audit.belongsTo(User, {
  foreignKey: "user_id",
  targetKey: "id",
});