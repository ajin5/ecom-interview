import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    title:String,
    description:String,
    createdAt:{
        type:Date,
        default:Date.now()
    }


})

const Product = mongoose.model("Product", productSchema)

export default Product