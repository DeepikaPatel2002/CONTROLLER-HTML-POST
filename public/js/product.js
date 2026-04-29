
const onSubmitHandler = (event) => {
    event.preventDefault();
    console.log('Form submitted');

    const product = event.target.productName.value;

    const obj = {

        productName: product
    };

    axios.post('http://localhost:4000/products', obj).then((result) => {
        console.log(result.data.value);
        alert("Prduct created successfully");
    })
}