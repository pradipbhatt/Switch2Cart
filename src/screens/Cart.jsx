// Switch2Kart — Cart

const Cart = ({ cart, navigate, updateQty, removeFromCart }) => {
  const { imgUrl } = window.S2K_DATA;

  const subtotal = cart.reduce((s, ci) => s + ci.product.price * ci.qty, 0);
  const mrpTotal = cart.reduce((s, ci) => s + ci.product.mrp * ci.qty, 0);
  const discount = mrpTotal - subtotal;
  const shipping = subtotal === 0 ? 0 : subtotal > 1499 ? 0 : 99;
  const total = subtotal + shipping;
  const itemCount = cart.reduce((s, ci) => s + ci.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="container cart-page fade-in">
        <div className="empty-cart">
          <Icon name="bag" size={48} stroke={1} style={{ color: "var(--gold-deep)" }} />
          <h3>Your bag is <em style={{ fontStyle: "italic", color: "var(--gold-deep)" }}>empty</em></h3>
          <p>Discover pieces worth keeping — vetted, curated, made to last.</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate({ name: "home" })}>
            Start shopping <Icon name="arrowRight" size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page fade-in">
      <div className="breadcrumb">
        <a onClick={() => navigate({ name: "home" })}>Home</a>
        <Icon name="chevRight" size={10} />
        <span>Shopping Bag</span>
      </div>
      <h1 className="cart-title">Your <em style={{ fontStyle: "italic", color: "var(--gold-deep)" }}>bag</em></h1>
      <div style={{ color: "var(--ink-500)", fontSize: 14 }}>{itemCount} {itemCount === 1 ? "piece" : "pieces"} · Reserved for 60 min</div>

      <div className="cart-grid">
        <div className="cart-items">
          {cart.map((ci, idx) => (
            <div key={idx} className="cart-item">
              <div className="cart-item-img">
                <img src={imgUrl(ci.product.image, 400)} alt={ci.product.name} />
              </div>
              <div>
                <div className="cart-item-brand">{ci.product.brand}</div>
                <div className="cart-item-name">{ci.product.name}</div>
                <div className="cart-item-attrs">
                  {ci.size && <span>Size: <strong>{ci.size}</strong></span>}
                  {ci.color && (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      Color:
                      <span style={{ width: 14, height: 14, background: ci.color, border: "1px solid var(--line-strong)", borderRadius: "50%" }}></span>
                    </span>
                  )}
                </div>
                <div className="cart-item-tools">
                  <div className="qty-stepper">
                    <button onClick={() => updateQty(idx, ci.qty - 1)} disabled={ci.qty <= 1}>
                      <Icon name="minus" size={12} />
                    </button>
                    <span className="num">{ci.qty}</span>
                    <button onClick={() => updateQty(idx, ci.qty + 1)}>
                      <Icon name="plus" size={12} />
                    </button>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeFromCart(idx)}>
                    <Icon name="trash" size={12} /> Remove
                  </button>
                  <button className="cart-item-remove">
                    <Icon name="heart" size={12} /> Move to wishlist
                  </button>
                </div>
              </div>
              <div className="cart-item-price">
                <div className="p">{fmtINR(ci.product.price * ci.qty)}</div>
                {ci.product.mrp > ci.product.price && (
                  <div className="m">{fmtINR(ci.product.mrp * ci.qty)}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="coupon-row">
            <input placeholder="Promo or gift code" />
            <button>Apply</button>
          </div>
          <div className="summary-row">
            <span>Subtotal ({itemCount} items)</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{fmtINR(mrpTotal)}</span>
          </div>
          {discount > 0 && (
            <div className="summary-row discount">
              <span>Edit discount</span>
              <span style={{ fontVariantNumeric: "tabular-nums" }}>− {fmtINR(discount)}</span>
            </div>
          )}
          <div className="summary-row">
            <span>Shipping</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{shipping === 0 ? "Free" : fmtINR(shipping)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{fmtINR(total)}</span>
          </div>
          <button
            className="btn btn-primary btn-lg"
            style={{ width: "100%", marginTop: 16 }}
            onClick={() => navigate({ name: "checkout" })}
          >
            Proceed to checkout <Icon name="arrowRight" size={14} />
          </button>
          <div className="row gap-2 mt-4" style={{ justifyContent: "center", color: "var(--ink-500)", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 600 }}>
            <Icon name="lock" size={12} stroke={1.2} />
            <span>Secure checkout</span>
          </div>
          <div className="mt-4" style={{ padding: 14, borderTop: "1px solid var(--line)", fontSize: 12, color: "var(--ink-500)", lineHeight: 1.6 }}>
            Order over <strong style={{ color: "var(--navy-900)" }}>₹1,499</strong> ships free. You're {subtotal > 1499 ? "all set." : `${fmtINR(1499 - subtotal)} away.`}
          </div>
        </aside>
      </div>
    </div>
  );
};

window.Cart = Cart;
