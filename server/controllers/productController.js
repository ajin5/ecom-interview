import Product from "../models/product.js"
// create product
export const products = async (req, res)=>{
   try{
     const {title, description} = req.body
    if(!title || !description){
        return res.status(400).json({message:"Fille all required once"})
    }

    const product = await Product.create({
        title, description
    })

    res.status(201).json({message:"Product Created", product})

   }catch(error){
    res.status(500).json({message:error.message})

   }



}

// get all products

export const getProducts = async (req, res)=>{
    try{

        const allProducts = await Product.find()
        res.status(200).json({allProducts})



    }catch(error){
        res.status(500).json({message: error.message})

    }

}

// get single product

export const singleProduct = async(req, res)=>{
    const {id} = req.params
    try{
        const oneProduct = await Product.findById(id)

        if(!oneProduct){
            return res.status(400).json({message:"no product"})
        }
        res.status(200).json({success: true,
      product: oneProduct})

    }catch(error){
        res.status(500).json({message:error.message})

    }
}