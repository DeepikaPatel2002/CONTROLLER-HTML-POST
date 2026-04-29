
const path = require('path');

 exports.getProducts = (req, res) => {
    res.sendFile(path.join(__dirname, '../view/product.html'));
}

exports.postProduct = (req, res) => {
  
    const data= req.body;
    
    res.json({value: data.productName});
}