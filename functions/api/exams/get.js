// Cloudflare Pages Function - Get Exam Attempts
// Mentor: returns ALL mentees' attempts.
// Mentee: returns ONLY their own attempts.
// Auth via ?pin=XXXX query param (kept simple — same convention as tracker).

const USERS = {
  '3205': { role: 'mentor', id: 'diego' },
  '4631': { role: 'mentor', id: 'camila' },
  '6959': { role: 'mentee', id: 'obioma' },
  '2010': { role: 'mentee', id: 'ricarda' },
  '5258': { role: 'mentee', id: 'juliette' },
  '3573': { role: 'mentee', id: 'ahmet' },
};

export async function onRequestGet(context) {
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };
  try {
    const url = new URL(context.request.url);
    const pin = url.searchParams.get('pin');
    const user = USERS[pin];
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 403, headers });
    }

    const kv = context.env.IFSA_DATA;
    if (!kv) {
      return new Response(JSON.stringify({ data: {}, source: 'no-kv' }), { headers });
    }

    const all = (await kv.get('exams', { type: 'json' })) || {};
    let payload;
    if (user.role === 'mentor') {
      payload = all;
    } else {
      payload = { [user.id]: all[user.id] || {} };
    }
    return new Response(JSON.stringify({ data: payload, source: 'kv' }), { headers });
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
