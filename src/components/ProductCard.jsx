import React from "react";

const ProductCard = ({ product }) => {
    if (!product) return null;
    
    return (
        <div className="product-card">
            <h3>{product.name}</h3>

            {!product.inStock && <span className="sold-out-badge">SOLD OUT</span>}

             <p style={{ color: product.isNew ? "#27ae60" : "#333" }}>
                {product.isNew 
                ? `$${product.price} ⭐ NEW` 
                : `$${product.price}`
                }
            </p>
        </div>
    );
};

export default ProductCard;
