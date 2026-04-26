// Cloudflare Pages Function - Save Exam Attempt
// Anyone with valid PIN can save THEIR OWN exam attempts.
// KV key: "exams"  →  { menteeId: { midterm: [attempt,...], final: [...] }, ... }

const USERS = {
  '3205': { role: 'mentor', id: 'diego' },
  '4631': { role: 'mentor', id: 'camila' },
  '6959': { role: 'mentee', id: 'obioma' },
  '2010': { role: 'mentee', id: 'ricarda' },
  '5258': { role: 'mentee', id: 'juliette' },
  '3573': { role: 'mentee', id: 'ahmet' },
};

const MAX_ATTEMPTS = 3;

export async function onRequestPost(context) {
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };
  try {
    const body = await context.request.json();
    const { pin, examId, attempt } = body;
    const user = USERS[pin];
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 403, headers });
    }
    if (!examId || !attempt) {
      return new Response(JSON.stringify({ error: 'Missing examId or attempt' }), { status: 400, headers });
    }

    const kv = context.env.IFSA_DATA;
    if (!kv) {
      return new Response(JSON.stringify({ error: 'KV not configured' }), { status: 500, headers });
    }

    const all = (await kv.get('exams', { type: 'json' })) || {};
    if (!all[user.id]) all[user.id] = {};
    if (!all[user.id][examId]) all[user.id][examId] = [];

    // Mentees: enforce max 3 attempts. Mentors: unlimited (preview).
    if (user.role === 'mentee' && all[user.id][examId].length >= MAX_ATTEMPTS) {
      return new Response(JSON.stringify({ error: 'Max attempts reached', attempts: all[user.id][examId].length }), { status: 409, headers });
    }

    all[user.id][examId].push(attempt);
    await kv.put('exams', JSON.stringify(all));

    return new Response(JSON.stringify({
      success: true,
      attempts: all[user.id][examId].length,
      remaining: user.role === 'mentee' ? Math.max(0, MAX_ATTEMPTS - all[user.id][examId].length) : null,
    }), { headers });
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
