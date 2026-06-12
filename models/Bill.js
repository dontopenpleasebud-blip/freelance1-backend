const mongoose = require("mongoose");

const BillSchema = new mongoose.Schema(
  {
    customerNumber: {
      type: String,
      ref: "CustomerNumber",
      required: true,
    },
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "card", "online"],
      required: true,
    },
    accountant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

const Bill = mongoose.model("Bill", BillSchema);

module.exports = Bill;
