import { Router } from "express";
import VelikController from "../controllers/VelikController.js";
import Velik from "../models/Velik.js";

const router = Router()

router.get("/veliks", VelikController.getVeliks)

router.get("/veliks/:id", VelikController.getVeliks1)
router.post("/create", VelikController.CreateVelik)
router.patch("/patch/:id", VelikController.patchVeliks)
router.delete("/delete/:id", VelikController.deleteVeliks)
export default router