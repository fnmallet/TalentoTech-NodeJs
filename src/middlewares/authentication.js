import jwt from "jsonwebtoken";
import dotenv from "dotenv/config";

const secret_key = process.env.JWT_SECRET_KEY;

export const authentication = (req, res, next) => {
    const [scheme, token] = (req.headers["authorization"] ?? "").split(" ");

    if (scheme !== "Bearer" || !token) return res.sendStatus(401);

    jwt.verify(token, secret_key, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};