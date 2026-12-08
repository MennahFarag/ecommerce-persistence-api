import orderRoutes from "./routes/order.routes";
import express from "express";
import userRoutes from "./routes/user.routes";
import productRoutes from "./routes/product.routes";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "E-Commerce API is running" });
});

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
export default app;