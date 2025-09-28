export const metadata = { title: 'Services – The Mobile RV Doctor' };

const services = [
  'Air conditioning & heating',
  'Appliances (refrigerators, water heaters, stoves)',
  'Electrical & 12V systems',
  'Plumbing & leaks',
  'Slide‑outs & awnings',
  'Leveling systems',
  'Winterization & seasonal maintenance',
];

export default function Page(){
  return (
    <main className="container">
      <h1>Services</h1>
      <p>Not sure which service is right for you? <a href="/contact">Contact us—it's free.</a></p>
      <ul>
        {services.map((s,i)=>(<li key={i} style={{marginBottom:'.5rem'}}>{s}</li>))}
      </ul>
      <p className="small">Don’t see your issue listed? Call <a href="tel:+18019108235">(801) 910‑8235</a>.</p>
    </main>
  );
}
