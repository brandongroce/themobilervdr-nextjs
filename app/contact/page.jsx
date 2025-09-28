export const metadata = { title: 'Contact – The Mobile RV Doctor' };

export default function Page(){
  return (
    <main className="container">
      <h1>Contact Us</h1>
      <p>Whether you have questions about our services or need help ASAP, send us a message or give us a call.</p>
      <form action="/api/contact" method="post" className="card" style={{display:'grid',gap:'.75rem'}}>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <textarea name="message" placeholder="How can we help?" rows={6} required />
        <button className="btn" type="submit">Send</button>
      </form>
      <p style={{marginTop:'1rem'}}><strong>Call or Text:</strong> <a href="tel:+18019108235">(801) 910‑8235</a></p>
    </main>
  );
}
