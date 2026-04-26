// Cloudflare Pages Function - Save Tracker Data
// Requires KV Namespace: IFSA_DATA bound in wrangler.toml

export async function onRequestPost(context) {
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

  try {
    const { request } = context;
    const body = await request.json();

    // Validate that request comes from a mentor (simple check via PIN in body)
    const MENTOR_PINS = ['3205', '4631'];
    if (!body.pin || !MENTOR_PINS.includes(body.pin)) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 403, headers });
    }

    const kv = context.env.IFSA_DATA;
    if (!kv) {
      return new Response(JSON.stringify({ error: 'KV not configured' }), { status: 500, headers });
    }

    await kv.put('tracker', JSON.stringify(body.data));

    return new Response(JSON.stringify({ success: true }), { headers });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500, headers });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
