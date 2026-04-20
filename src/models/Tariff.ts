import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Ticket } from "./Ticket";
import { Subscription } from "./Subscription";

export interface TariffI {
    id?: number;
    name: string;
    vehicle_type: "CAR" | "MOTORCYCLE" | "BICYCLE" | "OTHER";
    modality: "HOUR" | "DAY" | "MONTH";
    amount: number;
    description: string;
    status: "ACTIVE" | "INACTIVE";
    created_at?: Date;
    updated_at?: Date;
}

export class Tariff extends Model {
    public id!: number;
    public name!: string;
    public vehicle_type!: "CAR" | "MOTORCYCLE" | "BICYCLE" | "OTHER";
    public modality!: "HOUR" | "DAY" | "MONTH";
    public amount!: number;
    public description!: string;
    public status!: "ACTIVE" | "INACTIVE";
    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

Tariff.init(
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Name cannot be empty" },
            },
        },
        vehicle_type: {
            type: DataTypes.ENUM("CAR", "MOTORCYCLE", "BICYCLE", "OTHER"),
            allowNull: false,
            validate: {
                notEmpty: { msg: "Vehicle type is required" },
            },
        },
        modality: {
            type: DataTypes.ENUM("HOUR", "DAY", "MONTH"),
            allowNull: false,
            validate: {
                notEmpty: { msg: "Modality is required" },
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
        modelName: "Tariff",
        tableName: "tariffs",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",
    }
);

  Tariff.hasMany(Ticket, {
  foreignKey: "tariff_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Ticket.belongsTo(Tariff, {
  foreignKey: "tariff_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Tariff.hasMany(Subscription, {
  foreignKey: "tariff_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Subscription.belongsTo(Tariff, {
  foreignKey: "tariff_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});