import express from 'express';
import { protect } from '../middlewarres/authMiddleware.js';
import { isAdmin } from '../middlewarres/adminMiddleware.js';
import { addProduct, getProducts } from '../controllers/productController.js';

const router = express.Router();

router.post("/", protect, isAdmin, addProduct);
router.get("/", getProducts);


export default router;