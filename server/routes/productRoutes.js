import express from "express"
import {products, getProducts, singleProduct} from "../controllers/productController.js"
import authMiddleware from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/create", authMiddleware, products)
router.get("/products", authMiddleware, getProducts)
router.get("/product/:id",authMiddleware,singleProduct )

export default router
