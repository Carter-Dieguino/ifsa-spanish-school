// Cloudflare Pages Function - PIN Authentication
// KV Namespace: IFSA_DATA

const USERS = {
  '3205': { role: 'mentor', name: 'Diego', id: 'diego' },
  '4631': { role: 'mentor', name: 'Camila', id: 'camila' },
  '6959': { role: 'mentee', name: 'Obioma', id: 'obioma' },
  '2010': { role: 'mentee', name: 'Ricarda', id: 'ricarda' },
  '5258': { role: 'mentee', name: 'Juliette', id: 'juliette' },
  '3573': { role: 'mentee', name: 'Ahmet', id: 'ahmet' },
};

export async function onRequestPost(context) {
  const { request } = context;
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

  try {
    const { pin } = await request.json();
    const user = USERS[pin];

    if (user) {
      return new Response(JSON.stringify({ success: true, user }), { headers });
    }

    return new Response(JSON.stringify({ success: false, error: 'Invalid PIN' }), {
      status: 401,
      headers,
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Bad request' }), { status: 400, headers });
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
