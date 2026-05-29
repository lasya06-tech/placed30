const Product=require('../models/Product');
const express=require('express');
const router=express.Router();

//get all products

router.get('/products',async(req,res)=>{
    const found=Product.find();
    if(found){
        res.json(found);
    }
    else{
        res.status(400).json({msg:`No products found`});
    }
});

//get product by id

router.get('/products/:id',async(req,res)=>{
    const found=Product.findById(req.params.id);

    if(found){
        res.json(found);
    }
    else{
        res.status(400).json({msg:`No product found with id ${req.params.id}`});
    }
});

//create a product

router.post('/products',async(req,res)=>{
    const prod=new Product({
        id:req.body.id,
        name:req.body.name,
        price:req.body.price,
        category:req.body.price,
        stock:req.body.stock
    });

    const nextproduct=Product.save(prod);
    res.json(nextproduct);
});

//update a product

router.put('/products/:id',async(req,res)=>{
    const prod=Product.findByIdAndUpdate(req.params.id);
    if(prod){
        res.json(prod);
    }
    else{
        res.status(400).json({msg:`No product found`});
    }
});

//delete a product

router.delete('/products/delete/:id',async(req,res)=>{
    const prod=Product.findByIdAndDelete(req.params.id);

    if(prod){
        res.status(400).json({msg:`Product deleted ${req.params.id}successfully`});
    }
    else{
        res.status(400).json({msg:`Product with ${req.params.id} successfully`});
    }
});

//get product by category

router.get('/products/category/:category',async(req,res)=>{
    const found=Product.find({category:req.params.category});

    if(found){
        res.json(found);
    }
    else{
        res.status(400).json({msg:`No category found`});
    }
});

//sort products by price

router.get('/products/sort/price',async(req,res)=>{
    const found=Product.find().sort({price:-1});

    if(found){
        res.json(found);
    }
    else{
        res.status(400).json({msg:`Not found`});
    }
});

module.exports=router;



