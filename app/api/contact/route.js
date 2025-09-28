export async function POST(request){
  const form = await request.formData();
  const payload = Object.fromEntries(form.entries());
  // TODO: Wire this up to an email service (e.g., SendGrid) or store it.
  console.log('Contact form submission:', payload);
  return new Response(JSON.stringify({ ok:true }), { headers:{ 'content-type':'application/json' } });
}
