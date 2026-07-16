export default function RitualSection() {
  return (
    <section className="ritual">
      <div className="ritual__inner">
        <p className="ritual__label">The Labaib Ritual</p>
        <h2 className="ritual__heading">
          How We <span>Experience</span> Fragrance
        </h2>

        <div className="ritual__steps">
          <div className="ritual__step">
            <div className="ritual__connector" />
            <div className="ritual__number">01</div>
            <h4 className="ritual__step-title">Choose Your Attar</h4>
            <p className="ritual__step-text">
              Select a fragrance that resonates with your soul from our curated collection of pure attars.
            </p>
          </div>

          <div className="ritual__step">
            <div className="ritual__connector" />
            <div className="ritual__number">02</div>
            <h4 className="ritual__step-title">Layer Your Scent</h4>
            <p className="ritual__step-text">
              Apply to pulse points and let the notes unfold throughout the day — base, heart, top.
            </p>
          </div>

          <div className="ritual__step">
            <div className="ritual__number">03</div>
            <h4 className="ritual__step-title">Wear Your Abaya</h4>
            <p className="ritual__step-text">
              Complete your presence with an abaya that speaks elegance, modesty, and grace.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
