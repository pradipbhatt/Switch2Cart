// Switch2Kart — Account / Profile

const Account = ({ navigate, wishlist, toggleWishlist, addToCart }) => {
  const { PRODUCTS, productById, imgUrl } = window.S2K_DATA;
  const [tab, setTab] = React.useState("overview");

  // Demo user
  const user = {
    name: "Prasad Reddy",
    email: "prasad@switch2kart.com",
    phone: "+91 98XXX XXX42",
    member: "Gold",
    since: "March 2026",
    initials: "PR",
  };

  // Demo orders
  const orders = [
    {
      id: "S2K-742193",
      date: "24 May 2026",
      status: "Delivered",
      total: 6380,
      items: [
        { product: productById("m-001"), size: "L", qty: 1 },
        { product: productById("m-003"), size: "L", qty: 1 },
      ],
      eta: "Delivered 27 May",
    },
    {
      id: "S2K-739041",
      date: "12 May 2026",
      status: "In transit",
      total: 5890,
      items: [{ product: productById("f-001"), size: "100ml", qty: 1 }],
      eta: "Arriving Wed, 29 May",
    },
    {
      id: "S2K-731208",
      date: "28 Apr 2026",
      status: "Delivered",
      total: 4250,
      items: [{ product: productById("m-002"), size: "M", qty: 1 }],
      eta: "Delivered 03 May",
    },
  ];

  // Demo addresses
  const addresses = [
    {
      label: "Home", default: true,
      name: "Prasad Reddy",
      line: "4B, Indigo Towers, 12th Main, Indiranagar",
      city: "Bangalore, Karnataka 560038",
      phone: "+91 98XXX XXX42",
    },
    {
      label: "Office", default: false,
      name: "Prasad Reddy",
      line: "Floor 7, Prestige Atrium, Koramangala",
      city: "Bangalore, Karnataka 560095",
      phone: "+91 98XXX XXX42",
    },
  ];

  const wishlistProducts = wishlist.map((id) => productById(id)).filter(Boolean);

  const tabs = [
    { id: "overview", label: "Overview", icon: "user" },
    { id: "orders", label: "Orders", icon: "bag", badge: orders.length },
    { id: "wishlist", label: "Wishlist", icon: "heart", badge: wishlistProducts.length },
    { id: "addresses", label: "Addresses", icon: "pin" },
    { id: "payments", label: "Payment", icon: "lock" },
    { id: "settings", label: "Settings", icon: "sparkle" },
  ];

  return (
    <div className="fade-in container account-page">
      <div className="breadcrumb">
        <a onClick={() => navigate({ name: "home" })}>Home</a>
        <Icon name="chevRight" size={10} />
        <span>My Account</span>
      </div>

      {/* HEADER */}
      <div className="account-hero">
        <div className="acct-avatar">{user.initials}</div>
        <div style={{ flex: 1 }}>
          <div className="eyebrow" style={{ color: "var(--gold-deep)" }}>{user.member} Member · Since {user.since}</div>
          <h1 className="acct-name">Welcome back, <em>{user.name.split(" ")[0]}</em></h1>
          <div style={{ color: "var(--ink-500)", fontSize: 14, marginTop: 4 }}>{user.email} · {user.phone}</div>
        </div>
        <div className="acct-tier">
          <div className="acct-tier-num">2,140</div>
          <div className="eyebrow-soft">Loyalty points</div>
          <div style={{ fontSize: 11, color: "var(--gold-deep)", marginTop: 6 }}>360 to Platinum →</div>
        </div>
      </div>

      <div className="account-grid">
        {/* SIDE NAV */}
        <aside className="account-nav">
          {tabs.map((tt) => (
            <button
              key={tt.id}
              className={`acct-nav-item ${tab === tt.id ? "active" : ""}`}
              onClick={() => setTab(tt.id)}
            >
              <Icon name={tt.icon} size={16} />
              <span>{tt.label}</span>
              {tt.badge > 0 && <span className="acct-nav-badge">{tt.badge}</span>}
            </button>
          ))}
          <div className="acct-nav-sep" />
          <button className="acct-nav-item" style={{ color: "var(--ink-500)" }}>
            <Icon name="globe" size={16} />
            <span>Help Center</span>
          </button>
          <button className="acct-nav-item" style={{ color: "var(--danger)" }}>
            <Icon name="arrowRight" size={16} />
            <span>Sign out</span>
          </button>
        </aside>

        {/* CONTENT */}
        <div className="account-content">
          {tab === "overview" && (
            <div className="fade-in">
              <div className="acct-stat-row">
                <div className="acct-stat">
                  <div className="acct-stat-num">{orders.length}</div>
                  <div className="eyebrow-soft">Orders this year</div>
                </div>
                <div className="acct-stat">
                  <div className="acct-stat-num">{wishlistProducts.length}</div>
                  <div className="eyebrow-soft">Saved pieces</div>
                </div>
                <div className="acct-stat">
                  <div className="acct-stat-num">₹16,520</div>
                  <div className="eyebrow-soft">Lifetime value</div>
                </div>
                <div className="acct-stat acct-stat-gold">
                  <div className="acct-stat-num">2,140</div>
                  <div className="eyebrow-soft" style={{ color: "var(--paper-2)" }}>Loyalty points</div>
                </div>
              </div>

              <div className="acct-card">
                <div className="acct-card-head">
                  <div>
                    <div className="eyebrow">Most recent</div>
                    <h3 className="acct-card-title">Your last order</h3>
                  </div>
                  <button className="h-link" onClick={() => setTab("orders")}>All orders <Icon name="arrowRight" size={12} /></button>
                </div>
                <OrderRow order={orders[0]} navigate={navigate} />
              </div>

              <div className="acct-card">
                <div className="acct-card-head">
                  <div>
                    <div className="eyebrow">Curated for you</div>
                    <h3 className="acct-card-title">Based on your edits</h3>
                  </div>
                </div>
                <div className="product-grid">
                  {PRODUCTS.slice(0, 4).map((p) => (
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
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="fade-in">
              <div className="acct-card-head" style={{ paddingBottom: 24 }}>
                <div>
                  <div className="eyebrow">All orders</div>
                  <h3 className="acct-card-title">Order history</h3>
                </div>
                <select className="sort-select">
                  <option>All time</option>
                  <option>Last 30 days</option>
                  <option>Last 6 months</option>
                  <option>This year</option>
                </select>
              </div>
              {orders.map((o) => <OrderRow key={o.id} order={o} navigate={navigate} expanded />)}
            </div>
          )}

          {tab === "wishlist" && (
            <div className="fade-in">
              <div className="acct-card-head" style={{ paddingBottom: 24 }}>
                <div>
                  <div className="eyebrow">Saved for later</div>
                  <h3 className="acct-card-title">Your wishlist <span style={{ color: "var(--ink-500)", fontFamily: "var(--font-sans)", fontSize: 14, fontWeight: 400, marginLeft: 8 }}>· {wishlistProducts.length} pieces</span></h3>
                </div>
              </div>
              {wishlistProducts.length === 0 ? (
                <div style={{ padding: "80px 0", textAlign: "center", color: "var(--ink-500)" }}>
                  <Icon name="heart" size={48} stroke={1} style={{ color: "var(--gold-deep)" }} />
                  <p style={{ margin: "16px 0 24px" }}>No saved pieces yet. Tap the heart on anything you love.</p>
                  <button className="btn btn-primary" onClick={() => navigate({ name: "home" })}>Browse the edit</button>
                </div>
              ) : (
                <div className="product-grid">
                  {wishlistProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onOpen={(p) => navigate({ name: "product", id: p.id })}
                      onAdd={addToCart}
                      wishlisted={true}
                      onWishlist={(p) => toggleWishlist(p.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div className="fade-in">
              <div className="acct-card-head" style={{ paddingBottom: 24 }}>
                <div>
                  <div className="eyebrow">Saved addresses</div>
                  <h3 className="acct-card-title">Where we ship to</h3>
                </div>
                <button className="btn btn-ghost btn-sm"><Icon name="plus" size={12} /> Add address</button>
              </div>
              <div className="address-grid">
                {addresses.map((a, i) => (
                  <div key={i} className={`address-card ${a.default ? "default" : ""}`}>
                    <div className="row" style={{ justifyContent: "space-between" }}>
                      <div className="eyebrow" style={{ color: a.default ? "var(--gold-deep)" : "var(--ink-500)" }}>{a.label}</div>
                      {a.default && <span className="addr-default-tag">Default</span>}
                    </div>
                    <div style={{ marginTop: 14, fontSize: 14, color: "var(--navy-900)", fontWeight: 600 }}>{a.name}</div>
                    <div style={{ marginTop: 6, fontSize: 13, color: "var(--ink-500)", lineHeight: 1.6 }}>
                      {a.line}<br />{a.city}<br />{a.phone}
                    </div>
                    <div className="row gap-3 mt-4" style={{ paddingTop: 12, borderTop: "1px solid var(--line)" }}>
                      <button className="acct-link">Edit</button>
                      <span style={{ color: "var(--line-strong)" }}>·</span>
                      <button className="acct-link">Remove</button>
                      {!a.default && (<>
                        <span style={{ color: "var(--line-strong)" }}>·</span>
                        <button className="acct-link">Set as default</button>
                      </>)}
                    </div>
                  </div>
                ))}
                <button className="address-card add-new">
                  <Icon name="plus" size={28} stroke={1} />
                  <span>Add a new address</span>
                </button>
              </div>
            </div>
          )}

          {tab === "payments" && (
            <div className="fade-in">
              <div className="acct-card-head" style={{ paddingBottom: 24 }}>
                <div>
                  <div className="eyebrow">Saved methods</div>
                  <h3 className="acct-card-title">Payment options</h3>
                </div>
                <button className="btn btn-ghost btn-sm"><Icon name="plus" size={12} /> Add method</button>
              </div>
              <div className="payment-list">
                <div className="payment-card">
                  <div className="pay-brand visa">VISA</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--navy-900)" }}>HDFC Bank · Credit</div>
                    <div style={{ fontSize: 12, color: "var(--ink-500)", marginTop: 4, fontVariantNumeric: "tabular-nums", letterSpacing: "0.18em" }}>•••• •••• •••• 4291</div>
                    <div style={{ fontSize: 11, color: "var(--ink-500)", marginTop: 6 }}>Exp 09 / 28 · Default</div>
                  </div>
                  <button className="acct-link">Remove</button>
                </div>
                <div className="payment-card">
                  <div className="pay-brand upi">UPI</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--navy-900)" }}>Google Pay</div>
                    <div style={{ fontSize: 12, color: "var(--ink-500)", marginTop: 4 }}>prasad@oksbi</div>
                  </div>
                  <button className="acct-link">Remove</button>
                </div>
                <div className="payment-card">
                  <div className="pay-brand mc">MC</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--navy-900)" }}>ICICI Bank · Debit</div>
                    <div style={{ fontSize: 12, color: "var(--ink-500)", marginTop: 4, fontVariantNumeric: "tabular-nums", letterSpacing: "0.18em" }}>•••• •••• •••• 8108</div>
                    <div style={{ fontSize: 11, color: "var(--ink-500)", marginTop: 6 }}>Exp 04 / 27</div>
                  </div>
                  <button className="acct-link">Remove</button>
                </div>
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div className="fade-in">
              <div className="acct-card-head" style={{ paddingBottom: 24 }}>
                <div>
                  <div className="eyebrow">Profile</div>
                  <h3 className="acct-card-title">Account settings</h3>
                </div>
              </div>

              <div className="settings-block">
                <h4>Personal details</h4>
                <div className="form-row">
                  <div className="field"><label>Full name</label><input defaultValue={user.name} /></div>
                  <div className="field"><label>Display name</label><input defaultValue="Prasad" /></div>
                </div>
                <div className="form-row">
                  <div className="field"><label>Email</label><input defaultValue={user.email} /></div>
                  <div className="field"><label>Mobile</label><input defaultValue={user.phone} /></div>
                </div>
                <div className="form-row">
                  <div className="field"><label>Date of birth</label><input defaultValue="14 / 08 / 1992" /></div>
                  <div className="field">
                    <label>Gender</label>
                    <select defaultValue="m">
                      <option value="m">Male</option>
                      <option value="f">Female</option>
                      <option value="o">Prefer not to say</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary" style={{ marginTop: 8 }}>Save changes</button>
              </div>

              <div className="settings-block">
                <h4>Communication preferences</h4>
                <div className="setting-row">
                  <div>
                    <div className="setting-title">New arrivals & edits</div>
                    <div className="setting-sub">Weekly email curated to your style</div>
                  </div>
                  <Toggle on={true} />
                </div>
                <div className="setting-row">
                  <div>
                    <div className="setting-title">Order updates by WhatsApp</div>
                    <div className="setting-sub">Shipping, delivery, returns</div>
                  </div>
                  <Toggle on={true} />
                </div>
                <div className="setting-row">
                  <div>
                    <div className="setting-title">Sale & promotional offers</div>
                    <div className="setting-sub">Up to 3 messages per month</div>
                  </div>
                  <Toggle on={false} />
                </div>
                <div className="setting-row">
                  <div>
                    <div className="setting-title">Personalised recommendations</div>
                    <div className="setting-sub">Use my browsing & purchase history</div>
                  </div>
                  <Toggle on={true} />
                </div>
              </div>

              <div className="settings-block">
                <h4>Security</h4>
                <div className="setting-row">
                  <div>
                    <div className="setting-title">Password</div>
                    <div className="setting-sub">Last changed 3 months ago</div>
                  </div>
                  <button className="btn btn-ghost btn-sm">Change</button>
                </div>
                <div className="setting-row">
                  <div>
                    <div className="setting-title">Two-factor authentication</div>
                    <div className="setting-sub">SMS OTP on every sign-in</div>
                  </div>
                  <Toggle on={true} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const OrderRow = ({ order, navigate, expanded }) => {
  const { imgUrl } = window.S2K_DATA;
  const statusStyle = {
    "Delivered": { bg: "rgba(45, 122, 79, 0.1)", color: "var(--success)" },
    "In transit": { bg: "rgba(201, 169, 97, 0.18)", color: "var(--gold-deep)" },
    "Cancelled": { bg: "rgba(181, 62, 45, 0.1)", color: "var(--danger)" },
  }[order.status] || {};

  return (
    <div className="order-row">
      <div className="order-meta">
        <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div className="eyebrow-soft">Order {order.id}</div>
            <div style={{ fontSize: 13, color: "var(--ink-500)", marginTop: 4 }}>Placed {order.date}</div>
          </div>
          <span className="order-status" style={statusStyle}>{order.status}</span>
        </div>
        <div className="row gap-3 mt-4" style={{ flexWrap: "wrap" }}>
          {order.items.map((it, i) => (
            <div key={i} className="order-item-mini" onClick={() => navigate({ name: "product", id: it.product.id })}>
              <img src={imgUrl(it.product.image, 200)} alt={it.product.name} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--navy-900)", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{it.product.name}</div>
                <div style={{ fontSize: 11, color: "var(--ink-500)", marginTop: 2 }}>Size: {it.size} · Qty {it.qty}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center", marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
          <div>
            <span style={{ fontSize: 12, color: "var(--ink-500)" }}>Total · </span>
            <strong style={{ fontSize: 16, color: "var(--navy-900)", fontVariantNumeric: "tabular-nums" }}>{fmtINR(order.total)}</strong>
            <span style={{ marginLeft: 16, fontSize: 12, color: "var(--ink-500)" }}>{order.eta}</span>
          </div>
          <div className="row gap-3">
            <button className="btn btn-ghost btn-sm">Track</button>
            <button className="btn btn-ghost btn-sm">Invoice</button>
            {order.status === "Delivered" && <button className="btn btn-primary btn-sm">Reorder</button>}
          </div>
        </div>
      </div>
    </div>
  );
};

const Toggle = ({ on }) => {
  const [v, setV] = React.useState(on);
  return (
    <button
      className={`toggle ${v ? "on" : ""}`}
      onClick={() => setV(!v)}
      aria-pressed={v}
    >
      <span className="toggle-knob"></span>
    </button>
  );
};

window.Account = Account;
