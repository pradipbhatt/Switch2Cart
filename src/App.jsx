// Switch2Kart — App shell, router, state, tweaks
const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": ["#0A1628", "#C9A961", "#FAF8F3"],
  "displayFont": "Cormorant Garamond",
  "density": "regular",
  "cardStyle": "editorial",
  "heroVariant": "split"
}/*EDITMODE-END*/;

const PALETTE_OPTIONS = [
  ["#0A1628", "#C9A961", "#FAF8F3"],  // navy + gold + cream (default)
  ["#171717", "#B8924A", "#F5F2EA"],  // black + brass
  ["#1F3A2B", "#C9A961", "#F4F1EA"],  // forest + gold
  ["#4A1A1A", "#D6B576", "#FAF6EE"],  // burgundy + champagne
];

const DISPLAY_FONT_OPTIONS = ["Cormorant Garamond", "Tenor Sans", "Italiana", "DM Serif Display"];

const App = () => {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply tweaks to CSS variables
  useEffect(() => {
    const [brand, accent, bg] = t.palette;
    const root = document.documentElement;
    root.style.setProperty("--c-brand", brand);
    root.style.setProperty("--navy-900", brand);
    root.style.setProperty("--c-accent", accent);
    root.style.setProperty("--gold", accent);
    root.style.setProperty("--gold-deep", shade(accent, -18));
    root.style.setProperty("--gold-soft", shade(accent, 12));
    root.style.setProperty("--c-bg", bg);
    root.style.setProperty("--paper", bg);
    root.style.setProperty("--paper-2", shade(bg, -3));
    root.style.setProperty("--paper-3", shade(bg, -8));
    root.style.setProperty("--font-display", `"${t.displayFont}", "Times New Roman", serif`);

    // Density
    const density = t.density;
    if (density === "compact") {
      root.style.setProperty("--s-9", "64px");
      root.style.setProperty("--s-10", "96px");
    } else if (density === "comfy") {
      root.style.setProperty("--s-9", "128px");
      root.style.setProperty("--s-10", "160px");
    } else {
      root.style.setProperty("--s-9", "96px");
      root.style.setProperty("--s-10", "128px");
    }
  }, [t.palette, t.displayFont, t.density]);

  // Router state
  const [route, setRoute] = useState({ name: "home" });
  const navigate = (r) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Cart & wishlist
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const addToCart = (product, opts = {}) => {
    setCart((c) => {
      const size = opts.size || product.sizes[Math.floor(product.sizes.length / 2)];
      const color = opts.color || product.colors[0];
      const existing = c.findIndex((ci) => ci.product.id === product.id && ci.size === size && ci.color === color);
      if (existing >= 0) {
        const next = [...c];
        next[existing] = { ...next[existing], qty: next[existing].qty + 1 };
        return next;
      }
      return [...c, { product, size, color, qty: 1 }];
    });
    showToast(`Added to bag: ${product.name}`);
  };

  const updateQty = (idx, qty) => {
    if (qty < 1) return;
    setCart((c) => c.map((ci, i) => i === idx ? { ...ci, qty } : ci));
  };

  const removeFromCart = (idx) => {
    setCart((c) => c.filter((_, i) => i !== idx));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) => {
    setWishlist((w) => w.includes(productId) ? w.filter((x) => x !== productId) : [...w, productId]);
  };

  const cartCount = cart.reduce((s, ci) => s + ci.qty, 0);

  const sharedProps = {
    navigate,
    addToCart,
    wishlist,
    toggleWishlist,
    showToast,
  };

  let screen = null;
  if (route.name === "home") screen = <Home {...sharedProps} />;
  else if (route.name === "category") screen = <Category catId={route.cat} {...sharedProps} />;
  else if (route.name === "product") screen = <Product id={route.id} {...sharedProps} />;
  else if (route.name === "cart") screen = <Cart cart={cart} navigate={navigate} updateQty={updateQty} removeFromCart={removeFromCart} />;
  else if (route.name === "checkout") screen = <Checkout cart={cart} navigate={navigate} clearCart={clearCart} showToast={showToast} />;
  else if (route.name === "confirm") screen = <OrderConfirm orderId={route.orderId} total={route.total} navigate={navigate} />;
  else if (route.name === "account") screen = <Account {...sharedProps} />;

  const showHeader = route.name !== "confirm";

  return (
    <div className="app">
      {showHeader && (
        <Header
          route={route}
          navigate={navigate}
          cartCount={cartCount}
          wishlistCount={wishlist.length}
        />
      )}
      <main className="app-main">{screen}</main>
      <Footer />

      {toast && (
        <div className="toast" key={toast}>
          <Icon name="check" size={16} stroke={2.2} style={{ color: "var(--gold)" }} />
          <span>{toast}</span>
        </div>
      )}

      <TweaksPanel title="Switch2Kart Tweaks">
        <TweakSection label="Brand palette" />
        <TweakColor
          label="Palette"
          value={t.palette}
          options={PALETTE_OPTIONS}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakSection label="Typography" />
        <TweakSelect
          label="Display font"
          value={t.displayFont}
          options={DISPLAY_FONT_OPTIONS}
          onChange={(v) => setTweak("displayFont", v)}
        />
        <TweakSection label="Layout" />
        <TweakRadio
          label="Density"
          value={t.density}
          options={["compact", "regular", "comfy"]}
          onChange={(v) => setTweak("density", v)}
        />
        <TweakSection label="Quick jump" />
        <TweakButton label="Home" onClick={() => navigate({ name: "home" })} />
        <TweakButton label="Men's category" onClick={() => navigate({ name: "category", cat: "mens" })} />
        <TweakButton label="Sample PDP" onClick={() => navigate({ name: "product", id: "m-001" })} />
        <TweakButton label="Cart" onClick={() => navigate({ name: "cart" })} />
        <TweakButton label="Checkout" onClick={() => navigate({ name: "checkout" })} />
        <TweakButton label="My Account" onClick={() => navigate({ name: "account" })} />
      </TweaksPanel>
    </div>
  );
};

// Helper — lighten/darken hex
function shade(hex, pct) {
  const num = parseInt(hex.slice(1), 16);
  let r = (num >> 16) + Math.round(255 * pct / 100);
  let g = ((num >> 8) & 0xff) + Math.round(255 * pct / 100);
  let b = (num & 0xff) + Math.round(255 * pct / 100);
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
