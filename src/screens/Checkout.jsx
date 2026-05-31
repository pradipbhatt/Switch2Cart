// Switch2Kart — Checkout & Order Confirm

const Checkout = ({ cart, navigate, clearCart, showToast }) => {
  const { imgUrl } = window.S2K_DATA;
  const [step, setStep] = React.useState(1);
  const [contact, setContact] = React.useState({ email: "prasad@switch2kart.com", phone: "" });
  const [addr, setAddr] = React.useState({
    first: "Prasad", last: "Reddy",
    line1: "", line2: "",
    city: "Bangalore", state: "Karnataka", pin: "560001",
  });
  const [pay, setPay] = React.useState("upi");

  if (cart.length === 0) {
    return (
      <div className="container cart-page fade-in">
        <div className="empty-cart">
          <h3>Nothing to check out</h3>
          <button className="btn btn-primary btn-lg" onClick={() => navigate({ name: "home" })}>
            Start shopping <Icon name="arrowRight" size={14} />
          </button>
        </div>
      </div>
    );
  }

  const subtotal = cart.reduce((s, ci) => s + ci.product.price * ci.qty, 0);
  const mrpTotal = cart.reduce((s, ci) => s + ci.product.mrp * ci.qty, 0);
  const discount = mrpTotal - subtotal;
  const shipping = subtotal > 1499 ? 0 : 99;
  const total = subtotal + shipping;
  const itemCount = cart.reduce((s, ci) => s + ci.qty, 0);

  const placeOrder = () => {
    const orderId = "S2K-" + Math.floor(100000 + Math.random() * 900000);
    clearCart();
    navigate({ name: "confirm", orderId, total });
  };

  return (
    <div className="container checkout fade-in">
      <div className="breadcrumb">
        <a onClick={() => navigate({ name: "cart" })}>Bag</a>
        <Icon name="chevRight" size={10} />
        <span>Checkout</span>
      </div>
      <h1 className="cart-title">Check<em style={{ fontStyle: "italic", color: "var(--gold-deep)" }}>out</em></h1>

      <div className="checkout-grid">
        <div>
          {/* STEP 1 — CONTACT */}
          <div className="step-card">
            <div className="step-head">
              <span className={`step-num ${step > 1 ? "done" : ""}`}>
                {step > 1 ? <Icon name="check" size={14} stroke={2.4} /> : "1"}
              </span>
              <span className="step-title">Contact</span>
              {step > 1 && <button className="step-edit" onClick={() => setStep(1)}>Edit</button>}
            </div>
            <div className={`step-body ${step !== 1 ? "collapsed" : ""}`}>
              <div className="form-row">
                <div className="field">
                  <label>Email</label>
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Mobile</label>
                  <input
                    type="tel"
                    placeholder="+91"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value.replace(/\D/g, "") })}
                    maxLength={10}
                  />
                </div>
              </div>
              <label className="row gap-2" style={{ fontSize: 13, color: "var(--ink-700)" }}>
                <input type="checkbox" defaultChecked style={{ accentColor: "var(--navy-900)" }} />
                <span>Send order updates by WhatsApp</span>
              </label>
              <button
                className="btn btn-primary"
                style={{ marginTop: 24 }}
                onClick={() => contact.phone.length === 10 ? setStep(2) : showToast("Please enter a valid 10-digit mobile number")}
              >
                Continue to address <Icon name="arrowRight" size={14} />
              </button>
            </div>
            {step > 1 && (
              <div style={{ padding: "12px 24px 16px", fontSize: 13, color: "var(--ink-500)" }}>
                {contact.email} · +91 {contact.phone}
              </div>
            )}
          </div>

          {/* STEP 2 — ADDRESS */}
          <div className="step-card">
            <div className="step-head">
              <span className={`step-num ${step > 2 ? "done" : step < 2 ? "pending" : ""}`}>
                {step > 2 ? <Icon name="check" size={14} stroke={2.4} /> : "2"}
              </span>
              <span className="step-title">Shipping address</span>
              {step > 2 && <button className="step-edit" onClick={() => setStep(2)}>Edit</button>}
            </div>
            <div className={`step-body ${step !== 2 ? "collapsed" : ""}`}>
              <div className="form-row">
                <div className="field"><label>First name</label><input value={addr.first} onChange={(e) => setAddr({ ...addr, first: e.target.value })} /></div>
                <div className="field"><label>Last name</label><input value={addr.last} onChange={(e) => setAddr({ ...addr, last: e.target.value })} /></div>
              </div>
              <div className="form-row full">
                <div className="field"><label>Address line 1</label><input placeholder="Apartment, house, building, street" value={addr.line1} onChange={(e) => setAddr({ ...addr, line1: e.target.value })} /></div>
              </div>
              <div className="form-row full">
                <div className="field"><label>Address line 2 (optional)</label><input placeholder="Landmark, area" value={addr.line2} onChange={(e) => setAddr({ ...addr, line2: e.target.value })} /></div>
              </div>
              <div className="form-row" style={{ gridTemplateColumns: "1fr 1fr 140px" }}>
                <div className="field"><label>City</label><input value={addr.city} onChange={(e) => setAddr({ ...addr, city: e.target.value })} /></div>
                <div className="field"><label>State</label><input value={addr.state} onChange={(e) => setAddr({ ...addr, state: e.target.value })} /></div>
                <div className="field"><label>PIN</label><input value={addr.pin} maxLength={6} onChange={(e) => setAddr({ ...addr, pin: e.target.value.replace(/\D/g, "") })} /></div>
              </div>
              <button
                className="btn btn-primary"
                style={{ marginTop: 12 }}
                onClick={() => addr.line1 && addr.pin.length === 6 ? setStep(3) : showToast("Please complete your address")}
              >
                Continue to payment <Icon name="arrowRight" size={14} />
              </button>
            </div>
            {step > 2 && (
              <div style={{ padding: "12px 24px 16px", fontSize: 13, color: "var(--ink-500)" }}>
                {addr.first} {addr.last}, {addr.line1}, {addr.city}, {addr.state} – {addr.pin}
              </div>
            )}
          </div>

          {/* STEP 3 — PAYMENT */}
          <div className="step-card">
            <div className="step-head">
              <span className={`step-num ${step < 3 ? "pending" : ""}`}>3</span>
              <span className="step-title">Payment</span>
            </div>
            <div className={`step-body ${step !== 3 ? "collapsed" : ""}`}>
              {[
                { id: "upi", title: "UPI", sub: "Google Pay, PhonePe, Paytm, BHIM", icon: "UPI" },
                { id: "card", title: "Credit / Debit card", sub: "Visa, Mastercard, RuPay, Amex", icon: "VISA" },
                { id: "netbank", title: "Net banking", sub: "All major Indian banks", icon: "NB" },
                { id: "cod", title: "Cash on delivery", sub: "Pay when your order arrives · ₹40 handling fee", icon: "COD" },
              ].map((opt) => (
                <div
                  key={opt.id}
                  className={`pay-option ${pay === opt.id ? "active" : ""}`}
                  onClick={() => setPay(opt.id)}
                >
                  <span className="rad"></span>
                  <div className="pay-meta">
                    <div className="pay-title">{opt.title}</div>
                    <div className="pay-sub">{opt.sub}</div>
                  </div>
                  <span className="pay-icon">{opt.icon}</span>
                </div>
              ))}

              {pay === "upi" && (
                <div style={{ marginTop: 16, padding: 16, background: "var(--paper-2)" }}>
                  <div className="field">
                    <label>UPI ID</label>
                    <input placeholder="yourname@bank" />
                  </div>
                </div>
              )}
              {pay === "card" && (
                <div style={{ marginTop: 16, padding: 16, background: "var(--paper-2)" }}>
                  <div className="form-row full"><div className="field"><label>Card number</label><input placeholder="1234 5678 9012 3456" /></div></div>
                  <div className="form-row"><div className="field"><label>Expiry</label><input placeholder="MM / YY" /></div><div className="field"><label>CVV</label><input type="password" placeholder="•••" maxLength={4} /></div></div>
                </div>
              )}

              <button
                className="btn btn-gold btn-lg"
                style={{ marginTop: 24, width: "100%" }}
                onClick={placeOrder}
              >
                <Icon name="lock" size={14} stroke={1.6} /> &nbsp;Place order · {fmtINR(total)}
              </button>
              <div className="row gap-2 mt-4" style={{ justifyContent: "center", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--ink-500)", fontWeight: 600 }}>
                <Icon name="shield" size={12} stroke={1.4} />
                256-bit encrypted · Razorpay
              </div>
            </div>
          </div>
        </div>

        {/* SUMMARY */}
        <aside className="cart-summary" style={{ position: "sticky", top: 180 }}>
          <h3>Your order</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingBottom: 16, borderBottom: "1px solid var(--line-strong)" }}>
            {cart.map((ci, i) => (
              <div key={i} className="row gap-3" style={{ alignItems: "flex-start" }}>
                <div style={{ width: 56, aspectRatio: "3/4", background: "var(--paper-3)", flexShrink: 0, overflow: "hidden", position: "relative" }}>
                  <img src={imgUrl(ci.product.image, 200)} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
                  <span style={{ position: "absolute", top: -6, right: -6, width: 20, height: 20, background: "var(--navy-900)", color: "var(--gold)", borderRadius: "50%", fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{ci.qty}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold-deep)", fontWeight: 700 }}>{ci.product.brand}</div>
                  <div style={{ fontSize: 12, color: "var(--navy-900)", fontWeight: 500, lineHeight: 1.35, marginTop: 2 }}>{ci.product.name}</div>
                  {ci.size && <div style={{ fontSize: 11, color: "var(--ink-500)", marginTop: 4 }}>Size: <strong>{ci.size}</strong></div>}
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy-900)", fontVariantNumeric: "tabular-nums" }}>
                  {fmtINR(ci.product.price * ci.qty)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 12 }}>
            <div className="summary-row"><span>Subtotal</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{fmtINR(mrpTotal)}</span></div>
            {discount > 0 && <div className="summary-row discount"><span>Edit discount</span><span style={{ fontVariantNumeric: "tabular-nums" }}>− {fmtINR(discount)}</span></div>}
            <div className="summary-row"><span>Shipping</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{shipping === 0 ? "Free" : fmtINR(shipping)}</span></div>
            <div className="summary-row total"><span>Total</span><span style={{ fontVariantNumeric: "tabular-nums" }}>{fmtINR(total)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
};

const OrderConfirm = ({ orderId, total, navigate }) => {
  return (
    <div className="container confirm fade-in">
      <div className="confirm-check">
        <Icon name="check" size={36} stroke={2.2} />
      </div>
      <h1>Thank you, <em>truly</em>.</h1>
      <p>Your order is in. We'll send confirmation and tracking to your email within minutes.</p>

      <div className="confirm-order">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div className="eyebrow-soft">Order number</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--navy-900)", marginTop: 4 }}>{orderId}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="eyebrow-soft">Order total</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--navy-900)", marginTop: 4, fontVariantNumeric: "tabular-nums" }}>{fmtINR(total)}</div>
          </div>
        </div>
        <hr className="divider" style={{ margin: "20px 0" }} />
        <div className="row gap-4">
          <Icon name="truck" size={22} stroke={1.3} style={{ color: "var(--gold-deep)" }} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy-900)" }}>Estimated delivery</div>
            <div style={{ fontSize: 12, color: "var(--ink-500)", marginTop: 2 }}>3–6 business days · Shiprocket priority</div>
          </div>
        </div>
      </div>

      <div className="row gap-3" style={{ justifyContent: "center" }}>
        <button className="btn btn-primary btn-lg" onClick={() => navigate({ name: "home" })}>
          Continue shopping
        </button>
        <button className="btn btn-ghost btn-lg">
          Track order
        </button>
      </div>

      <p style={{ marginTop: 48, fontSize: 12, color: "var(--ink-500)", letterSpacing: "0.02em" }}>
        Need help? Reach our concierge at <a style={{ color: "var(--gold-deep)", textDecoration: "underline" }}>care@switch2kart.com</a>
      </p>
    </div>
  );
};

window.Checkout = Checkout;
window.OrderConfirm = OrderConfirm;
