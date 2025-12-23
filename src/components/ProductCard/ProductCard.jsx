import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="image-wrapper">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <div>
          <h4>{product.title}</h4>
          <p>₹ {product.price}</p>
        </div>
        <span className="wishlist">♡</span>
      </div>
    </div>
  );
}
