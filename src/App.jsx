import React from "react";
import ProductList from "./components/ProductList";
import { products } from "./data/products";

function App() {
  return (
    <div>
      <h1>E-commerce Product Catalog</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;
