export default function Page() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>Expert RV Appliance Repair & Mobile Service</h1>
          <p style={{maxWidth:800,opacity:.95}}>Whether you have a stuck slide-out or the A/C isn’t working and the kids are sweating, we’ll come get you going. If it can’t be fixed on site, we’ll help you craft a solid repair plan and leave you better than we found you.</p>
          <div style={{marginTop:'1rem',display:'flex',gap:'.75rem',flexWrap:'wrap'}}>
            <a className="btn" href="tel:+18019108235">Call Now</a>
            <a className="btn" href="/contact" style={{background:'#374151'}}>Request Service</a>
          </div>
        </div>
      </section>

      <section className="container" style={{paddingTop:'2rem'}}>
        <div className="grid">
          <div className="card">
            <h3>RVTAA Certified Technicians</h3>
            <p>Knowledgeable, friendly, and fast. We know when you call, it’s stressful—our goal is to sort everything out as soon as possible.</p>
          </div>
          <div className="card">
            <h3>Mobile RV Repair</h3>
            <p>We bring the shop to you to save time, money, and hassles—so you can get back to being a Happy Camper.</p>
          </div>
          <div className="card">
            <h3>Quality Promise</h3>
            <p>We troubleshoot decisively to pinpoint the problem and fix it right.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
