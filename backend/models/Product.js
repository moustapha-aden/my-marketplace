const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Product = sequelize.define("Product", {
  name: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  price: DataTypes.FLOAT,
  sellerName: DataTypes.STRING,
  contact: DataTypes.STRING,
  image: DataTypes.STRING
}, { timestamps: true });

module.exports = Product;
