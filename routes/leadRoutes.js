import express from "express";
import {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
} from "../controllers/leadController.js";

const router = express.Router();

router.post("/", createLead);          // Create
router.get("/", getLeads);             // Read all
router.get("/:id", getLeadById);       // Read one
router.put("/:id", updateLead);        // Update
router.delete("/:id", deleteLead);     // Delete

export default router;