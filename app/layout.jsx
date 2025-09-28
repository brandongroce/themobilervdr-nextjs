import './styles/globals.css';

export const metadata = {
  title: 'The Mobile RV Doctor – Expert RV Repair',
  description: 'Mobile RV repair and RV appliance service. We come to you.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'1rem'}}>
            <div style={{display:'flex',alignItems:'center',gap:'.75rem'}}>
              <div className="badge">RVTAA Certified</div>
              <strong>The Mobile RV Doctor</strong>
            </div>
            <nav className="nav">
              <a href="/">Home</a>
              <a href="/services">Services</a>
              <a href="/payments">Payments</a>
              <a href="/contact">Contact</a>
            </nav>
            <a className="btn" href="tel:+18019108235">(801) 910-8235</a>
          </div>
        </header>
        {children}
        <footer>
          <div className="container">
            <div className="grid">
              <div>
                <strong>The Mobile RV Doctor</strong><br/>
                <span className="small">Mobile RV repair in Utah</span><br/>
                <a href="tel:+18019108235">(801) 910-8235</a>
              </div>
              <div>
                <div><a href="/privacy-policy">Privacy Policy</a></div>
                <div><a href="/terms-and-conditions">Terms & Conditions</a></div>
              </div>
            </div>
            <div className="small" style={{marginTop:'1rem'}}>© 2022–2025 The Mobile RV Doctor — All Rights Reserved.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
