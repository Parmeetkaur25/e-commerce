function HeroSection() {
  return (
    <section className="hero">

      {/* LEFT CONTENT */}
      <div className="hero-content">

        <p className="hero-tag">
          NEW COLLECTION 2026
        </p>

        <h1>
          Discover <span>Fashion</span> <br />
          That Speaks <br />
          For You
        </h1>

        <p className="hero-text">
          Explore premium fashion, trending styles,
          and exclusive collections at unbeatable prices.
        </p>

        <button className="hero-btn">
          Shop Now
        </button>

      </div>


      {/* RIGHT IMAGE */}
      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop"
          alt="fashion"
        />

      </div>

    </section>
  );
}

export default HeroSection;