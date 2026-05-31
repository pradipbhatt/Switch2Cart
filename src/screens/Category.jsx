// Switch2Kart — Category (PLP)

const Category = ({ catId, navigate, addToCart, wishlist, toggleWishlist }) => {
  const { CATEGORIES, productsByCat } = window.S2K_DATA;
  const cat = CATEGORIES.find((c) => c.id === catId);
  const all = productsByCat(catId);

  const [sub, setSub] = React.useState("All");
  const [sort, setSort] = React.useState("Featured");
  const [priceMax, setPriceMax] = React.useState(10000);
  const [openFilter, setOpenFilter] = React.useState({ price: true, brand: true, size: true, color: false });

  const subs = ["All", ...Array.from(new Set(all.map((p) => p.sub)))];
  const brands = Array.from(new Set(all.map((p) => p.brand)));

  let list = all.filter((p) => sub === "All" || p.sub === sub);
  list = list.filter((p) => p.price <= priceMax);
  if (sort === "Price: Low to High") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "Price: High to Low") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "Top Rated") list = [...list].sort((a, b) => b.rating - a.rating);
  if (sort === "Newest") list = [...list].sort((a, b) => (b.badge === "New") - (a.badge === "New"));

  const toggle = (k) => setOpenFilter((s) => ({ ...s, [k]: !s[k] }));

  return (
    <div className="fade-in">
      <section className="plp-hero">
        <div className="container">
          <div className="breadcrumb">
            <a onClick={() => navigate({ name: "home" })}>Home</a>
            <Icon name="chevRight" size={10} />
            <span>{cat.name}</span>
          </div>
          <h1 className="plp-title">{cat.name.split(" ")[0]} <em>{cat.name.split(" ").slice(1).join(" ")}</em></h1>
          <p style={{ color: "var(--ink-500)", maxWidth: "52ch", margin: 0 }}>{cat.blurb}</p>

          <div className="plp-meta">
            <div className="subcat-chips">
              {subs.map((s) => (
                <button
                  key={s}
                  className={`subcat-chip ${sub === s ? "active" : ""}`}
                  onClick={() => setSub(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="plp-body">
          {/* FILTER PANEL */}
          <aside className="filter-panel">
            <h5>Refine</h5>

            <div className="filter-group">
              <div className="filter-group-title" onClick={() => toggle("price")}>
                Price <Icon name={openFilter.price ? "chevUp" : "chevDown"} size={12} />
              </div>
              {openFilter.price && (
                <div>
                  <input
                    type="range"
                    min={500}
                    max={10000}
                    step={100}
                    value={priceMax}
                    onChange={(e) => setPriceMax(+e.target.value)}
                    style={{ width: "100%", accentColor: "var(--navy-900)" }}
                  />
                  <div className="row" style={{ justifyContent: "space-between", fontSize: 12, color: "var(--ink-500)", marginTop: 4 }}>
                    <span>₹500</span>
                    <span style={{ color: "var(--navy-900)", fontWeight: 700 }}>Under ₹{priceMax.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="filter-group">
              <div className="filter-group-title" onClick={() => toggle("brand")}>
                Brand <Icon name={openFilter.brand ? "chevUp" : "chevDown"} size={12} />
              </div>
              {openFilter.brand && brands.map((b) => (
                <label key={b} className="filter-opt">
                  <input type="checkbox" />
                  <span>{b}</span>
                  <span className="count">{all.filter((p) => p.brand === b).length}</span>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <div className="filter-group-title" onClick={() => toggle("size")}>
                Size <Icon name={openFilter.size ? "chevUp" : "chevDown"} size={12} />
              </div>
              {openFilter.size && (
                <div className="row gap-2" style={{ flexWrap: "wrap" }}>
                  {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
                    <button key={s} className="size-chip" style={{ minWidth: 44, height: 36, fontSize: 12 }}>{s}</button>
                  ))}
                </div>
              )}
            </div>

            <div className="filter-group">
              <div className="filter-group-title" onClick={() => toggle("color")}>
                Color <Icon name={openFilter.color ? "chevUp" : "chevDown"} size={12} />
              </div>
              {openFilter.color && (
                <div className="row gap-2" style={{ flexWrap: "wrap" }}>
                  {["#0A1628", "#E8E2D2", "#7C8471", "#3D3D3D", "#5C4A2E", "#8B0000"].map((c) => (
                    <button key={c} className="swatch" style={{ background: c }}></button>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* PRODUCTS */}
          <div>
            <div className="plp-sort">
              <span style={{ fontSize: 13, color: "var(--ink-500)" }}>
                <strong style={{ color: "var(--navy-900)" }}>{list.length}</strong> pieces
              </span>
              <div className="row gap-3">
                <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option>Featured</option>
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Top Rated</option>
                </select>
              </div>
            </div>

            {list.length === 0 ? (
              <div className="no-results">
                <p>No pieces match your filters.</p>
                <button className="btn btn-ghost mt-3" onClick={() => { setSub("All"); setPriceMax(10000); }}>Clear filters</button>
              </div>
            ) : (
              <div className="product-grid">
                {list.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onOpen={(p) => navigate({ name: "product", id: p.id })}
                    onAdd={addToCart}
                    wishlisted={wishlist.includes(p.id)}
                    onWishlist={(p) => toggleWishlist(p.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

window.Category = Category;
