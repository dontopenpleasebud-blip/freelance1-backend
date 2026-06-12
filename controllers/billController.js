const Bill = require("../models/Bill");
const Product = require("../models/Product");

// Create a new bill
exports.createBill = async (req, res) => {
  try {
    const { customerNumber, products, paymentMethod } = req.body;
    if (customerNumber.length !== 10 || !/^\d{10}$/.test(customerNumber)) {
      return res
        .status(400)
        .json({ message: "Customer number must be 10 digits" });
    }
    if (
      !customerNumber ||
      !products ||
      products.length === 0 ||
      !paymentMethod
    ) {
      return res.status(400).json({
        message: "Customer number, products, and payment method are required",
      });
    }
    // Calculate total amount
    // console.log("Products received in request body:", products);
    let totalAmount = 0;
    for (const item of products) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res
          .status(404)
          .json({ message: `Product not found: ${item.product}` });
      }
      totalAmount += product.price * item.quantity;
      // console.log(
      //   `Product: ${product.name}, Price: ${product.price}, Quantity: ${item.quantity}, Subtotal: ${
      //     product.price * item.quantity
      //   }`,
      // );
    }
    const bill = new Bill({
      customerNumber,
      accountant: req.user._id,
      products,
      totalAmount,
      paymentMethod,
    });
    await bill.save();
    res.status(201).json(bill);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all bills
exports.getBills = async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate("accountant", "name")
      .populate("products.product", "name price");
    res.json(bills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get a single bill by ID
exports.getBillById = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate("accountant", "name")
      .populate("products.product", "name price");
    if (!bill) {
      return res.status(404).json({ message: "Bill not found" });
    }
    res.json(bill);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get bills by customer Number
exports.getBillByCustomerNumber = async (req, res) => {
  try {
    if (req.params.customerNumber.length !== 10) {
      return res
        .status(400)
        .json({ message: "Customer number must be 10 digits" });
    }
    const bills = await Bill.find({ customerNumber: req.params.customerNumber })
      .populate("accountant", "name")
      .populate("products.product", "name price");
    if (bills.length === 0) {
      return res
        .status(404)
        .json({ message: "No bills found for this customer number" });
    }
    res.json(bills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get bills by Accountant ID
exports.getBillByAccountantId = async (req, res) => {
  try {
    const bills = await Bill.find({ accountant: req.params.accountantId })
      .populate("accountant", "name")
      .populate("products.product", "name price");
    res.json(bills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
