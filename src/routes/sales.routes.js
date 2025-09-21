import { Router } from "express";
import { getSales, seedSales } from "../controllers/sales.controller.js";

const router = Router()

router.post('/seed-sales', seedSales) 
router.get('/getSales', getSales)

export default router 