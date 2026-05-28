const products = [
  { id: 1, name: "Laptop", category: "electronics", price: 1000, inStock: true, popularity: 90 },
  { id: 2, name: "Phone", category: "electronics", price: 500, inStock: false, popularity: 95 },
  { id: 3, name: "Shoes", category: "fashion", price: 120, inStock: true, popularity: 70 },
  { id: 4, name: "T-Shirt", category: "fashion", price: 40, inStock: true, popularity: 60 },
  { id: 5, name: "Watch", category: "accessories", price: 250, inStock: true, popularity: 85 }
];

const filteredProducts = products.filter(product => {
  return (
    product.category === "electronics" &&
    product.price >= 400 &&
    product.price <= 1200
  );
});

console.log("Filtered Products:");
console.log(filteredProducts);

const transformedProducts = filteredProducts.map(product => {
  const discount = 10;
  const finalPrice = product.price - (product.price * discount / 100);

  return {
    name: product.name,
    category: product.category,
    originalPrice: product.price,
    finalPrice: finalPrice,
    inStock: product.inStock
  };
});

console.log("\nTransformed Products:");
console.log(transformedProducts);

const sortedProducts = [...transformedProducts].sort((a, b) => {
  const productA = products.find(p => p.name === a.name);
  const productB = products.find(p => p.name === b.name);

  return productB.popularity - productA.popularity;
});

console.log("\nSorted Products:");
console.log(sortedProducts);