    const express = require('express');
    const app = express();
    const PORT = 5000;
    const cors = require("cors");
    require('./db/config');
    const User = require('./db/Users');
    const Product = require("./db/Product")
    app.use(express.json());
    app.use(cors());

    app.get('/', (req, res) => {
      res.send('<h1>Hello from your simple Express server!</h1>');
    });
    
    app.post('/signup', async(req, res) => {
      const user = new User(req.body);
      const result = await user.save();
      let data = result.toObject();
      delete result.password;
      res.send(data);
    });

    app.post('/login',async(req,res) =>{
      //console.log(req.body);
      if(req.body.email && req.body.password){
      let user = await User.findOne(req.body).select("-password")
      if(user){
        res.send(user);
      }else{
        res.send({result:'No user found'})
      }
      }else{
        res.send({result:'Please provide all deatils'})
      }
    });

     app.post('/add-product',async(req,res) =>{
      //console.log(req.body);
      let product = new Product(req.body);
      let result = await product.save()
      res.send(result);
    });
    app.get("/products",async(req,res) =>{
      let products = await Product.find();
      if(products.length >0){
        res.send(products)
      }else{
        res.send({result:"No product found"});
      }
    });
    app.delete("/product/:id", async (req, res) => {
    const result = await Product.deleteOne({ _id: req.params.id });
    if (result.deletedCount > 0) {
        res.send({ message: "Product deleted successfully", result });
    } else {
        res.status(404).send({ message: "Product not found" });
    }
    });
    app.get("/product/:id", async(req,res) =>{
      let result = await Product.findOne({_id:req.params.id});
      if(result){
        res.send(result)
      }else{
        res.send("No record found");
      }
    });
    app.put("/product/:id",async(req,res) =>{
      let result = await Product.updateOne({_id: req.params.id},
        {
          $set : req.body
        })
        res.send(result)
    })
    // Start the server and listen for incoming requests
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });