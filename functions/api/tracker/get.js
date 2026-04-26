// Cloudflare Pages Function - Get Tracker Data
// Requires KV Namespace: IFSA_DATA bound in wrangler.toml

export async function onRequestGet(context) {
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

  try {
    const kv = context.env.IFSA_DATA;
    if (!kv) {
      return new Response(JSON.stringify({ data: {}, source: 'no-kv' }), { headers });
    }

    const data = await kv.get('tracker', { type: 'json' });
    return new Response(JSON.stringify({ data: data || {}, source: 'kv' }), { headers });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500, headers });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
