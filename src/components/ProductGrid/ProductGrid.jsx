import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductGrid.css";


export default function ProductGrid({ activeCategory, sort }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  let filtered = [...products];

  if (activeCategory !== "ALL") {
    filtered = filtered.filter((p) => p.category === activeCategory);
  }

  if (sort === "LOW_HIGH") filtered.sort((a, b) => a.price - b.price);
  if (sort === "HIGH_LOW") filtered.sort((a, b) => b.price - a.price);

  return (
    <section className="products">
      {filtered.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
