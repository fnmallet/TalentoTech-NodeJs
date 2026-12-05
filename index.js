import express from "express";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import productsRoutes from "./src/routes/products.routes.js";
import cors from "cors";
import authRoutes from "./src/routes/auth.routes.js";
import bodyParser from "body-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(cors({
    origin: "*"
}));
app.use(bodyParser.json());

app.use("/auth", authRoutes);
app.use("/api", productsRoutes);

app.use(express.static(join(__dirname, "public")));

app.use((req, res) => {
    res.status(404).json({
        error: "Not Found",
        message: `El recurso ${req.url} no fue encontrado`
    });
});

app.listen(process.env.PORT, process.env.HOST, () => { });