import React from "react";
import "./About.css";

export default function About() {
  return (
    <main className="about-page">
      <div className="about-container">
        {/* LEFT COLUMN: headings, paragraphs, image */}
        <div className="about-left">
          <h1 className="about-title">About StepUp</h1>

          <p className="about-intro">
            StepUp is India’s largest sports and athleisure footwear brand.
            Incorporated in 2006, StepUp Activewear is one of the leading
            players in organized sports & casual footwear sector in India. Since
            2016, the flagship brand "StepUp", has been the largest sports and
            athleisure footwear brand in India, in both volume and value terms.
            The company's products are available via an expansive Pan-India
            network of over 15,000 geo-tagged multi-brand retail stores, 35+
            company-owned exclusive outlets, large format stores such as
            Walmart, Vishal Retail and Reliance Smart among others and all the
            leading e-commerce portals.
          </p>

          <h2 className="mission-heading">Our Mission</h2>

          <p className="mission-paragraph">
            At StepUp we craft shoes with care for everyone- men, women and kids,
            with an equal attention to detail, letting each shoe speak for
            itself. The world-class quality, trendy designs and affordable
            prices have captured the imagination of millions of people, across
            the country- making StepUp, an aspirational brand especially for -
            young adults, everyday performers and fashionistas.
          </p>

          {/* Left-column image (below mission text) */}
          <div>
            <img
              src="/images/abt2.png"
              alt="StepUp - product"
              className="left-img"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: decorative image */}
        <div>
          <div>
            <img
              src="/images/abt.png"
              alt="Decorative shoes"
              
            />
          </div>
        </div>
      </div>

      {/* FEATURES - three columns below the two-column area */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature">
            <h3>Simplicity In Design</h3>
            <p>
              No flashy logos, No senseless details, Just the world’s most
              comfortable shoes, made naturally and designed practically. It’s
              that simple.
            </p>
          </div>

          <div className="feature">
            <h3>Confidence in Comfort</h3>
            <p>
              Trying is believing. Give our shoes a shot for 30 days, and if
              you’re not walking on cloud nine, we’ll take them back — no
              questions asked.
            </p>
          </div>

          <div className="feature">
            <h3>Made from Nature</h3>
            <p>
              The footwear industry often overlooks mother Nature’s materials in
              favor of cheaper, synthetic alternatives. We think it’s time to
              change that.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
