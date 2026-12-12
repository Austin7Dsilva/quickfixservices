const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        service: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1000,
        },
        customerName: {
            type: String,
            required: true,
            trim: true,
            maxlength: 120,
        },
        customerPhone: {
            type: String,
            required: true,
            trim: true,
        },
        location: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500,
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "completed", "cancelled"],
            default: "pending",
        },
        statusHistory: [
            {
                status: {
                    type: String,
                    enum: ["pending", "confirmed", "completed", "cancelled"],
                    required: true,
                },
                updatedAt: {
                    type: Date,
                    required: true,
                    default: Date.now,
                },
            },
        ],
    },
    { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
