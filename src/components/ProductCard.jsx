// Switch2Kart — ProductCard

const fmtINR = (n) => "₹" + n.toLocaleString("en-IN");
const pctOff = (price, mrp) => Math.round(((mrp - price) / mrp) * 100);

const ProductCard = ({ product, onOpen, onAdd, wishlisted, onWishlist, variant = "editorial" }) => {
  const off = pctOff(product.price, product.mrp);
  return (
    <div className="product-card" onClick={() => onOpen?.(product)}>
      <div className="pc-image">
        <img src={window.S2K_DATA.imgUrl(product.image, 600)} alt={product.name} loading="lazy" />
        {product.badge && <span className="pc-badge">{product.badge}</span>}
        <button
          className={`pc-wishlist ${wishlisted ? "active" : ""}`}
          onClick={(e) => { e.stopPropagation(); onWishlist?.(product); }}
          aria-label="Wishlist"
        >
          <Icon name={wishlisted ? "heartFill" : "heart"} size={16} />
        </button>
        <button
          className="pc-quickadd"
          onClick={(e) => { e.stopPropagation(); onAdd?.(product); }}
        >
          <Icon name="bag" size={14} /> &nbsp;Add to bag
        </button>
      </div>
      <div className="pc-info">
        <div className="pc-brand">{product.brand}</div>
        <div className="pc-name">{product.name}</div>
        {variant === "editorial" && (
          <div className="pc-rating">
            <Icon name="starFill" size={11} stroke={0} style={{ color: "var(--gold-deep)" }} />
            <span>{product.rating}</span>
            <span style={{ color: "var(--ink-400)", fontWeight: 400 }}>({product.reviews.toLocaleString("en-IN")})</span>
          </div>
        )}
        <div className="pc-price-row">
          <span className="pc-price">{fmtINR(product.price)}</span>
          <span className="pc-mrp">{fmtINR(product.mrp)}</span>
          <span className="pc-off">{off}% off</span>
        </div>
      </div>
    </div>
  );
};

window.ProductCard = ProductCard;
window.fmtINR = fmtINR;
window.pctOff = pctOff;
