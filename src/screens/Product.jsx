// Switch2Kart — Product Detail Page

const Product = ({ id, navigate, addToCart, wishlist, toggleWishlist, showToast }) => {
  const { CATEGORIES, productById, productsByCat, imgUrl } = window.S2K_DATA;
  const p = productById(id);
  if (!p) return <div className="container" style={{ padding: 80 }}>Product not found.</div>;

  const cat = CATEGORIES.find((c) => c.id === p.cat);
  const related = productsByCat(p.cat).filter((x) => x.id !== p.id).slice(0, 4);

  const [imgIdx, setImgIdx] = React.useState(0);
  const [colorIdx, setColorIdx] = React.useState(0);
  const [size, setSize] = React.useState(null);
  const [pin, setPin] = React.useState("");
  const [acc, setAcc] = React.useState({ details: true, ship: false, care: false });
  const wished = wishlist.includes(p.id);

  const off = pctOff(p.price, p.mrp);
  const images = p.images && p.images.length ? p.images : [p.image];

  const handleAdd = () => {
    if (!size) {
      showToast("Please select a size");
      return;
    }
    addToCart(p, { size, color: p.colors[colorIdx] });
  };

  const handleBuyNow = () => {
    if (!size) {
      showToast("Please select a size");
      return;
    }
    addToCart(p, { size, color: p.colors[colorIdx] });
    navigate({ name: "checkout" });
  };

  return (
    <div className="fade-in container pdp">
      <div className="breadcrumb">
        <a onClick={() => navigate({ name: "home" })}>Home</a>
        <Icon name="chevRight" size={10} />
        <a onClick={() => navigate({ name: "category", cat: p.cat })}>{cat.name}</a>
        <Icon name="chevRight" size={10} />
        <span>{p.sub}</span>
      </div>

      <div className="pdp-grid">
        {/* GALLERY */}
        <div className="pdp-gallery">
          <div className="pdp-thumbs">
            {images.map((im, i) => (
              <div
                key={i}
                className={`pdp-thumb ${i === imgIdx ? "active" : ""}`}
                onClick={() => setImgIdx(i)}
              >
                <img src={imgUrl(im, 200)} alt="" />
              </div>
            ))}
          </div>
          <div className="pdp-main-img">
            <img src={imgUrl(images[imgIdx], 1000)} alt={p.name} />
          </div>
        </div>

        {/* META */}
        <div className="pdp-meta">
          <div className="pdp-brand">{p.brand}</div>
          <h1 className="pdp-name">{p.name}</h1>
          <div className="pdp-rating">
            <span className="stars">
              {[1,2,3,4,5].map((n) => (
                <Icon key={n} name={n <= Math.round(p.rating) ? "starFill" : "star"} size={13} stroke={0.8} />
              ))}
            </span>
            <span style={{ fontWeight: 700, color: "var(--navy-900)" }}>{p.rating}</span>
            <span style={{ color: "var(--ink-500)" }}>· {p.reviews.toLocaleString("en-IN")} reviews</span>
          </div>

          <div className="pdp-price-row">
            <span className="pdp-price">{fmtINR(p.price)}</span>
            <span className="pdp-mrp">{fmtINR(p.mrp)}</span>
            <span className="pdp-off">{off}% off</span>
          </div>
          <div className="pdp-tax">Inclusive of all taxes</div>

          {/* COLOR */}
          {p.colors && p.colors.length > 1 && (
            <div className="pdp-section">
              <div className="pdp-section-label">
                <span>Color · <span style={{ color: "var(--ink-500)", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>{["Stone", "Midnight", "Olive", "Charcoal", "Cognac"][colorIdx] || "Selected"}</span></span>
              </div>
              <div className="swatch-row">
                {p.colors.map((c, i) => (
                  <button
                    key={i}
                    className={`swatch ${i === colorIdx ? "active" : ""}`}
                    style={{ background: c }}
                    onClick={() => setColorIdx(i)}
                    aria-label={`Color ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* SIZE */}
          <div className="pdp-section">
            <div className="pdp-section-label">
              <span>Size</span>
              <span className="hint">Size guide →</span>
            </div>
            <div className="size-row">
              {p.sizes.map((s, i) => (
                <button
                  key={s}
                  className={`size-chip ${size === s ? "active" : ""} ${i === p.sizes.length - 1 && p.cat === "mens" ? "oos" : ""}`}
                  onClick={() => i === p.sizes.length - 1 && p.cat === "mens" ? null : setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* PINCODE */}
          <div className="pdp-pincode">
            <Icon name="pin" size={16} stroke={1.4} style={{ color: "var(--gold-deep)" }} />
            <input
              type="text"
              placeholder="Enter PIN code"
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
            />
            {pin.length === 6 ? (
              <span className="pin-ok"><Icon name="check" size={12} stroke={2} /> Delivers in 3 days</span>
            ) : (
              <button style={{ background: "none", border: "none", color: "var(--gold-deep)", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 700, cursor: "pointer" }}>Check</button>
            )}
          </div>

          {/* ACTIONS */}
          <div className="pdp-actions">
            <button className="btn btn-ghost btn-lg" onClick={handleAdd}>
              <Icon name="bag" size={14} /> Add to bag
            </button>
            <button className="btn btn-primary btn-lg" onClick={handleBuyNow}>
              Buy now <Icon name="arrowRight" size={14} />
            </button>
            <button
              className="icon-btn"
              style={{ height: 56, width: 56, border: "1px solid var(--line-strong)", borderRadius: 2 }}
              onClick={() => toggleWishlist(p.id)}
              aria-label="Wishlist"
            >
              <Icon name={wished ? "heartFill" : "heart"} size={18} style={{ color: wished ? "var(--danger)" : "currentColor" }} />
            </button>
          </div>

          {/* PROMISE */}
          <div className="pdp-promise">
            <div className="pdp-promise-item">
              <span className="ico"><Icon name="shield" size={20} stroke={1.2} /></span>
              <div>
                <div className="tt">Quality verified</div>
                <div className="ss">100% genuine</div>
              </div>
            </div>
            <div className="pdp-promise-item">
              <span className="ico"><Icon name="return" size={20} stroke={1.2} /></span>
              <div>
                <div className="tt">15-day returns</div>
                <div className="ss">Easy & free</div>
              </div>
            </div>
            <div className="pdp-promise-item">
              <span className="ico"><Icon name="truck" size={20} stroke={1.2} /></span>
              <div>
                <div className="tt">Free shipping</div>
                <div className="ss">Orders ₹1,499+</div>
              </div>
            </div>
          </div>

          {/* DESCRIPTION + DETAILS */}
          <div className="accordion">
            <div className="accordion-head" onClick={() => setAcc((s) => ({ ...s, details: !s.details }))}>
              Details & Craft
              <Icon name={acc.details ? "minus" : "plus"} size={14} />
            </div>
            {acc.details && (
              <div className="accordion-body">
                <p style={{ margin: "0 0 12px" }}>{p.description}</p>
                <ul>
                  {p.details.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </div>
            )}
          </div>
          <div className="accordion">
            <div className="accordion-head" onClick={() => setAcc((s) => ({ ...s, ship: !s.ship }))}>
              Shipping & Returns
              <Icon name={acc.ship ? "minus" : "plus"} size={14} />
            </div>
            {acc.ship && (
              <div className="accordion-body">
                <p>Complimentary shipping pan-India on orders over ₹1,499. Standard delivery in 3–6 business days. Cash on delivery available. Returns accepted within 15 days of receipt — original tags must be intact.</p>
              </div>
            )}
          </div>
          <div className="accordion">
            <div className="accordion-head" onClick={() => setAcc((s) => ({ ...s, care: !s.care }))}>
              Care Instructions
              <Icon name={acc.care ? "minus" : "plus"} size={14} />
            </div>
            {acc.care && (
              <div className="accordion-body">
                <p>Gentle machine wash, cool. Wash with similar colors. Do not bleach. Iron on reverse, low heat. Avoid prolonged direct sunlight.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RELATED */}
      <section className="section" style={{ paddingTop: "var(--s-9)", paddingBottom: 0 }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">You may also like</div>
            <h2>From the same <em>edit</em></h2>
          </div>
        </div>
        <div className="product-grid">
          {related.map((rp) => (
            <ProductCard
              key={rp.id}
              product={rp}
              onOpen={(rp) => navigate({ name: "product", id: rp.id })}
              onAdd={(rp) => addToCart(rp)}
              wishlisted={wishlist.includes(rp.id)}
              onWishlist={(rp) => toggleWishlist(rp.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

window.Product = Product;
