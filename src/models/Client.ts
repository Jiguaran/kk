import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Vehicle } from "./Vehicle";

export interface ClientI {
  id?: number;
  document_type: string;
  document_number: string;
  name: string;
  phone: string;
  email: string;
  status: "ACTIVE" | "INACTIVE";
  created_at?: Date;
  updated_at?: Date;
}

export class Client extends Model {
  public id!: number;
  public document_type!: string;
  public document_number!: string;
  public name!: string;
  public phone!: string;
  public email!: string;
  public status!: "ACTIVE" | "INACTIVE";
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Client.init(
  {
    document_type: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Document type cannot be empty" },
      },
    },
    document_number: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: "Document number cannot be empty" },
      },
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Name cannot be empty" },
      },
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Phone cannot be empty" },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: { msg: "Email must be valid" },
        notEmpty: { msg: "Email cannot be empty" },
      },
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    modelName: "Client",
    tableName: "clients",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

/* ================= RELATIONSHIPS ================= */

Client.hasMany(Vehicle, {
  foreignKey: "client_id",
  sourceKey: "id",
});

Vehicle.belongsTo(Client, {
  foreignKey: "client_id",
  targetKey: "id",
});