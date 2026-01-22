var productName=document.getElementById("productName");
var productPrice=document.getElementById("productPrice");
var productCategory=document.getElementById("productCategory");
var productDesc=document.getElementById("productDesc");
var productImage=document.getElementById("productImage");
var addBtn=document.getElementById("addBtn");
var updateBtn=document.getElementById("updateBtn");
var searchValue=document.getElementById("searchInput");
var indexProduct;
var searchTimer;
var productsContainer=[];
if(localStorage.getItem("products")!=null){
    productsContainer=JSON.parse( localStorage.getItem("products"));
    displayProducts();
}
function searchWithDebounce() {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        displayProducts();
    }, 500);
}
function displayProducts() {
    var term=searchValue.value.toLowerCase();
    var cartoona=``;
    for(var i=0;i<productsContainer.length;i++){
        if (productsContainer[i].name.toLowerCase().includes(term)==true) {
            cartoona+=`<tr>
              <td>${i+1}</td>
              <td>${productsContainer[i].name}</td>
              <td>${productsContainer[i].price}</td>
              <td>${productsContainer[i].category}</td>
              <td>${productsContainer[i].desc}</td>
              <td><img src="${productsContainer[i].image}" width="100px" alt="Product Image"></td>
              <td>
                <button
                  onclick="deleteProduct(${i})"
                  class="btn btn-danger text-capitalize"
                >
                  delete product
                </button>
                <button
                  onclick="setProductData(${i})"
                  class="btn btn-warning text-capitalize"
                >
                  update product
                </button>
              </td>
            </tr>`;
        }
    }
    document.getElementById("tbody").innerHTML=cartoona;
}
function addProduct() {
    if (validationFun(productName,'msgName')&&
        validationFun(productPrice,'msgPrice')&&
        validationFun(productDesc,'msgDesc')&&
        validationFun(productImage,'msgImage')) {
            
       var product={
        name:productName.value,
        price:productPrice.value,
        category:productCategory.value,
        desc:productDesc.value,
        image:productImage.files[0]?.name ? `img/${productImage.files[0]?.name}` : `img/download (1).jfif`
    }
    productsContainer.push(product);
    localStorage.setItem("products",JSON.stringify(productsContainer));
    clearForm();
    displayProducts(); 
    }else{
        alert("Please enter valid data");
        return;
    }
}
function validationFun(ele,msgId) {
    var regex={
        productName:/^[A-Za-z\s]{3,30}$/,
        productPrice:/^\d{1,6}(\.\d{1,2})?$/,
        productDesc:/^[A-Za-z0-9\s\.,'-]{10,300}$/,
        productImage: /^.+\.(jpg|jpeg|png|avif|jpeg|svg|jfif)$/
    }
    var msg=document.getElementById(msgId);
    if(regex[ele.id].test(ele.value)){
        ele.classList.add("is-valid");
        ele.classList.remove("is-invalid");
        msg.classList.add("d-none");
        return true;
    }else{
        ele.classList.add("is-invalid");
        ele.classList.remove("is-valid");
        msg.classList.remove("d-none");
        return false;
    }
}
function deleteProduct(index) {
    productsContainer.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(productsContainer));
    displayProducts();
}
function setProductData(index) {
    indexProduct=index;
    var product=productsContainer[index];
    productName.value=product.name;
    productPrice.value=product.price;
    productCategory.value=product.category;
    productDesc.value=product.desc;
    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
}
function updateProduct() {
    if (validationFun(productName,'msgName')&&
        validationFun(productPrice,'msgPrice')&&
        validationFun(productDesc,'msgDesc')) {
 var product={
        name:productName.value,
        price:productPrice.value,
        category:productCategory.value,
        desc:productDesc.value,
        image:""
    }
    if (productImage.files[0]) {
        if(validationFun(productImage,'msgImage')){
            product.image= `img/${productImage.files[0]?.name}` 
        }else{
        alert("Please enter valid image");
        return;
    }
    }else{
        product.image=productsContainer[indexProduct].image;
    }
    productsContainer.splice(indexProduct, 1, product);
    localStorage.setItem("products", JSON.stringify(productsContainer));
    clearForm();
    displayProducts();
    updateBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
        }else{
        alert("Please enter valid data");
        return;
    }
}
function clearForm() {
    productName.value="";
    productPrice.value="";
    productCategory.value="TV";
    productDesc.value="";
    productImage.value="";
    productName.classList.remove("is-valid");
    productPrice.classList.remove("is-valid");
    productCategory.classList.remove("is-valid");
    productDesc.classList.remove("is-valid");
    productImage.classList.remove("is-valid");
}