export const metadata = { title: 'Payments – The Mobile RV Doctor' };

export default function Page(){
  return (
    <main className="container">
      <h1>Payments</h1>
      <p>We accept major payment methods. Please contact us if you need an invoice or to pay by phone.</p>
      <div className="grid">
        <div className="card"><strong>By Phone</strong><p>Call <a href="tel:+18019108235">(801) 910‑8235</a> to pay.</p></div>
        <div className="card"><strong>In Person</strong><p>Pay at time of service.</p></div>
      </div>
    </main>
  );
}
