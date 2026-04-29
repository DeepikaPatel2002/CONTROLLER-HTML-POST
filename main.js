
const express = require('express');
const app = express();
const port = 4000;


const productRoutes=require('./routes/products');

app.use(express.static('public'));

app.use(express.json());

app.use('/products',productRoutes);


app.listen(port,()=>{
    console.log(`Server is running at http://localhost:${port}`);
})