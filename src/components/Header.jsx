// Switch2Kart — Header (utility bar + brand bar + primary nav)

const Header = ({ route, navigate, cartCount, wishlistCount }) => {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "mens", label: "Men's" },
    { id: "kids", label: "Kids" },
    { id: "fragrance", label: "Fragrance" },
    { id: "new", label: "New In" },
    { id: "sale", label: "Sale", cls: "sale" },
    { id: "journal", label: "The Journal" },
  ];

  const goToCategory = (id) => {
    if (id === "home") return navigate({ name: "home" });
    if (id === "new" || id === "sale" || id === "journal") return; // demo stub
    navigate({ name: "category", cat: id });
  };

  const active = route.name === "home" ? "home" : route.cat;

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container">
          <div className="marquee">
            <span>Complimentary shipping over ₹1,499</span>
            <span className="gold-dot"></span>
            <span>Easy 15-day returns</span>
            <span className="gold-dot"></span>
            <span>COD available across India</span>
          </div>
          <div className="util-links">
            <a onClick={() => navigate({ name: "account" })}>Hi, Prasad</a>
            <a onClick={() => navigate({ name: "account" })}>Track order</a>
            <a>Sell with us</a>
            <a><Icon name="globe" size={12} /> &nbsp;EN / INR</a>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="brand-bar">
          <div className="brand-actions-left">
            <button className="search-pill" aria-label="Search">
              <Icon name="search" size={14} />
              <span>Search for products, brands, ideas…</span>
            </button>
          </div>

          <div className="logo" onClick={() => navigate({ name: "home" })} style={{ cursor: "pointer" }}>
            <div className="logo-mark">switch<span className="amp">2</span>kart</div>
            <div className="logo-tag">Curated · Premium · Trusted</div>
          </div>

          <div className="brand-actions">
            <button className="icon-btn" aria-label="Account" onClick={() => navigate({ name: "account" })}>
              <Icon name="user" size={20} />
            </button>
            <button className="icon-btn" aria-label="Wishlist">
              <Icon name="heart" size={20} />
              {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
            </button>
            <button className="icon-btn" aria-label="Bag" onClick={() => navigate({ name: "cart" })}>
              <Icon name="bag" size={20} />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>

      <nav className="primary-nav">
        <div className="container">
          {navItems.map((n) => (
            <a
              key={n.id}
              className={`${n.cls || ""} ${active === n.id ? "active" : ""}`}
              onClick={() => goToCategory(n.id)}
            >
              {n.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

window.Header = Header;
