const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB, sequelize } = require("./config/db");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

connectDB();

// Synchroniser les modèles (crée les tables si elles n'existent pas)
sequelize.sync({ alter: true }).then(() => console.log("DB synced"));

// Routes
const productRoutes = require("./routes/products");
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
