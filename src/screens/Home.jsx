// Switch2Kart — Home screen
// Editorial-feel landing inspired by premium fashion houses

const Home = ({ navigate, addToCart, wishlist, toggleWishlist }) => {
  const { CATEGORIES, PRODUCTS, productsByCat, imgUrl } = window.S2K_DATA;

  const editorial = productsByCat("mens").slice(0, 4);
  const newIn = [...productsByCat("mens"), ...productsByCat("fragrance")].slice(0, 4);
  const kidsEdit = productsByCat("kids").slice(0, 4);

  return (
    <div className="fade-in">
      {/* HERO — editorial split */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">The Spring Edit · 2026</div>
            <h1 className="serif hero-headline">
              Quality, <em>uncompromised.</em><br />Style, <em>considered.</em>
            </h1>
            <p className="hero-lede">
              A curated marketplace of refined essentials — for those who notice the stitch,
              the weight of the fabric, and the way a perfume lingers. We vet every partner so you don't have to.
            </p>
            <div className="row gap-3 mt-5">
              <button className="btn btn-primary btn-lg" onClick={() => navigate({ name: "category", cat: "mens" })}>
                Shop Men's <Icon name="arrowRight" size={14} />
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => navigate({ name: "category", cat: "fragrance" })}>
                Discover Fragrance
              </button>
            </div>
            <div className="row gap-6 mt-8 hero-meta">
              <div>
                <div className="hero-meta-num">240+</div>
                <div className="eyebrow-soft">Vetted brands</div>
              </div>
              <div className="hero-meta-sep" />
              <div>
                <div className="hero-meta-num">15-day</div>
                <div className="eyebrow-soft">Easy returns</div>
              </div>
              <div className="hero-meta-sep" />
              <div>
                <div className="hero-meta-num">4.8 ★</div>
                <div className="eyebrow-soft">Avg. rating</div>
              </div>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-img-main">
              <img src={imgUrl("photo-1617137968427-85924c800a22", 1000)} alt="Premium menswear" />
            </div>
            <div className="hero-img-small">
              <img src={imgUrl("photo-1541643600914-78b084683601", 600)} alt="Fragrance" />
              <div className="hero-img-cap">
                <div className="eyebrow" style={{ color: "var(--gold)" }}>Featured</div>
                <div className="serif" style={{ fontSize: 18, color: "#fff", marginTop: 4 }}>Oud Nuit — 100ml</div>
              </div>
            </div>
            <div className="hero-stamp">
              <div className="stamp-ring">
                <div className="serif" style={{ fontSize: 22, fontStyle: "italic", color: "var(--navy-900)" }}>Est.</div>
                <div className="serif" style={{ fontSize: 28, color: "var(--navy-900)", lineHeight: 1 }}>2026</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div className="container row" style={{ justifyContent: "space-between" }}>
          <div className="trust-item">
            <Icon name="shield" size={22} stroke={1.2} />
            <div>
              <div className="trust-title">Quality, verified</div>
              <div className="trust-sub">Every product, every partner</div>
            </div>
          </div>
          <div className="trust-item">
            <Icon name="truck" size={22} stroke={1.2} />
            <div>
              <div className="trust-title">Free shipping ₹1,499+</div>
              <div className="trust-sub">Pan-India in 3–6 days</div>
            </div>
          </div>
          <div className="trust-item">
            <Icon name="return" size={22} stroke={1.2} />
            <div>
              <div className="trust-title">Effortless returns</div>
              <div className="trust-sub">15 days, no questions</div>
            </div>
          </div>
          <div className="trust-item">
            <Icon name="award" size={22} stroke={1.2} />
            <div>
              <div className="trust-title">Direct from makers</div>
              <div className="trust-sub">Mills, ateliers, perfumers</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Three worlds</div>
              <h2>Edits, <em>curated</em></h2>
            </div>
            <a className="h-link">View all categories <Icon name="arrowRight" size={12} /></a>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => (
              <div
                key={c.id}
                className={`cat-card cat-card-${i}`}
                onClick={() => navigate({ name: "category", cat: c.id })}
              >
                <div className="cat-img">
                  <img src={imgUrl(c.image, 800)} alt={c.name} loading="lazy" />
                </div>
                <div className="cat-meta">
                  <div className="eyebrow" style={{ color: "var(--gold)" }}>{c.tag}</div>
                  <h3 className="serif cat-name">{c.name}</h3>
                  <p>{c.blurb}</p>
                  <div className="cat-cta">
                    <span>{c.count} pieces</span>
                    <Icon name="arrowRight" size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Just landed</div>
              <h2>New <em>this week</em></h2>
            </div>
            <a className="h-link" onClick={() => navigate({ name: "category", cat: "mens" })}>
              Shop all new <Icon name="arrowRight" size={12} />
            </a>
          </div>
          <div className="product-grid">
            {newIn.map((p) => (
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
      </section>

      {/* EDITORIAL SPLIT — DUST-esque flagship moment */}
      <section className="editorial-split">
        <div className="container es-grid">
          <div className="es-image">
            <img src={imgUrl("photo-1593030761757-71fae45fa0e7", 1000)} alt="Editorial" />
          </div>
          <div className="es-copy">
            <div className="eyebrow" style={{ color: "var(--gold)" }}>The Atelier Series</div>
            <h2 className="serif es-title">A wardrobe<br />built to <em>outlast</em><br />the trend cycle.</h2>
            <p className="es-lede">
              Half-canvas tailoring. Egyptian-blend Oxford cotton. Hand-finished Italian leather.
              The pieces in our Atelier Series are made for years of wear — not seasons.
            </p>
            <button className="btn btn-gold btn-lg mt-4">
              Explore the series <Icon name="arrowRight" size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* LITTLE HOURS — KIDS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Little Hours</div>
              <h2>For the smallest, <em>the softest</em></h2>
            </div>
            <a className="h-link" onClick={() => navigate({ name: "category", cat: "kids" })}>
              Shop kids' <Icon name="arrowRight" size={12} />
            </a>
          </div>
          <div className="product-grid">
            {kidsEdit.map((p) => (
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
      </section>

      {/* TESTIMONIAL / PROMISE */}
      <section className="promise">
        <div className="container">
          <div className="quote-mark serif">"</div>
          <blockquote className="serif promise-text">
            When quality is uncompromised, customer satisfaction follows <em>naturally</em>.
          </blockquote>
          <div className="promise-attrib">
            <div className="eyebrow-soft" style={{ color: "var(--paper-2)" }}>The Switch2Kart Promise</div>
          </div>
        </div>
      </section>
    </div>
  );
};

window.Home = Home;
