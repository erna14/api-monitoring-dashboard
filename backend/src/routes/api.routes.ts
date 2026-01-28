import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { getEndpoints, createEndpoint, deleteEndpoint } from "../controllers/api.controller";

const router = Router();

router.get("/", authMiddleware, getEndpoints);
router.post("/", authMiddleware, createEndpoint);
router.delete("/:id", authMiddleware, deleteEndpoint);

export default router;