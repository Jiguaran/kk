import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import { Ticket } from "./Ticket";
import { User } from "./authorization/User";

export interface PaymentI {
    id?: number;
    ticket_id?: number;
    subscription_id?: number;
    method: "CASH" | "CARD" | "TRANSFER" | "QR";
    amount: number;
    date: Date;
    reference?: string;
    responsible_id: number;
    status: "PENDING" | "PAID" | "CANCELLED";
    created_at?: Date;
    updated_at?: Date;
}

export class Payment extends Model {
    public id!: number;
    public ticket_id!: number;
    public subscription_id!: number;
    public method!: "CASH" | "CARD" | "TRANSFER" | "QR";
    public amount!: number;
    public date!: Date;
    public reference!: string;
    public responsible_id!: number;
    public status!: "PENDING" | "PAID" | "CANCELLED";
    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

Payment.init(
    {
        ticket_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        subscription_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        method: {
            type: DataTypes.ENUM("CASH", "CARD", "TRANSFER", "QR"),
            allowNull: false,
            validate: {
                notEmpty: { msg: "Payment method is required" },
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
        date: {
            type: DataTypes.DATE,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Payment date is required" },
            },
        },
        reference: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        responsible_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notEmpty: { msg: "Responsible user is required" },
            },
        },
        status: {
            type: DataTypes.ENUM("PENDING", "PAID", "CANCELLED"),
            defaultValue: "PAID",
        },
    },
    {
        sequelize,
        modelName: "Payment",
        tableName: "payments",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at",
        validate: {
            paymentReferenceRequired() {
                if (!this.ticket_id && !this.subscription_id) {
                    throw new Error("Payment must be related to a ticket or a subscription");
                }

                if (this.ticket_id && this.subscription_id) {
                    throw new Error("Payment cannot be related to both a ticket and a subscription at the same time");
                }
            },
        },
    }
);

Ticket.hasMany(Payment, {
  foreignKey: "ticket_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Payment.belongsTo(Ticket, {
  foreignKey: "ticket_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

User.hasMany(Payment, {
  foreignKey: "responsible_id",
  sourceKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});

Payment.belongsTo(User, {
  foreignKey: "responsible_id",
  targetKey: "id",
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});