import express from "express";
import AuthController from "../controller/AuthController";

const ApiRouter = express.Router();

ApiRouter.post("/api/login", AuthController.login);
ApiRouter.post("/api/register", AuthController.register);
ApiRouter.get("/api/me", AuthController.me);

export default ApiRouter;
