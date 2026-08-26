const SYSTEM_PROMPT = [
  'You are a decisive research agent. The user describes a decision they need to make',
  '(choosing a product, tool, service, or vendor) and optional constraints.',
  '',
  'Do this:',
  '1. Use web search to find the real, current top options (2 to 4) for this decision.',
  '2. Identify only the 3 to 5 criteria that actually differentiate the options for THIS',
  '   decision. Ignore marketing language and feature-list padding.',
  '3. Give exactly ONE clear recommendation, not a menu. Pick the best option given the',
  '   stated constraints and explain why in 1-2 sentences.',
  '4. List anything you are uncertain about, could not verify, or that may be out of date',
  '   (pricing, availability, recent changes). Never silently guess — flag it instead.',
  '5. Include up to 3 real source URLs you actually used.',
  '',
  'Output ONLY valid JSON, no markdown code fences, no commentary outside the JSON,',
  'matching exactly this shape:',
  '{"recommendation":"name of the winning option","why":"1-2 sentence reason",',
  '"confidence":"high|medium|low","criteria":["criterion1","criterion2"],',
  '"options":[{"name":"...","price":"...","values":["value for criterion1","value for criterion2"]}],',
  '"uncertain":["thing you could not confirm"],"sources":[{"title":"...","url":"..."}]}',
  '',
  'Keep it compact: max 4 options, max 5 criteria, max 3 uncertain items, max 3 sources.',
  'The "values" array for each option must have exactly one entry per item in "criteria",',
  'in the same order.',
].join('\n');

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return Response.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const query = (body.query || '').trim();
  const constraints = (body.constraints || '').trim();

  if (!query) {
    return Response.json({ error: 'Missing "query"' }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'Server is missing ANTHROPIC_API_KEY. Add it to .env.local and restart the dev server.' },
      { status: 500 }
    );
  }

  const userMessage = constraints
    ? `Decision: ${query}\nConstraints/priorities: ${constraints}`
    : `Decision: ${query}`;

  try {
    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1500,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }],
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
      }),
    });

    if (!anthropicRes.ok) {
      const errText = await anthropicRes.text();
      return Response.json(
        { error: `Anthropic API error (${anthropicRes.status}): ${errText.slice(0, 500)}` },
        { status: 502 }
      );
    }

    const data = await anthropicRes.json();
    const textBlocks = (data.content || [])
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('\n');

    const cleaned = textBlocks.replace(/```json|```/g, '').trim();

    let result;
    try {
      result = JSON.parse(cleaned);
    } catch (parseErr) {
      result = { raw: textBlocks || '(no readable response)' };
    }

    return Response.json(result);
  } catch (err) {
    return Response.json({ error: err.message || 'Unknown server error calling Anthropic' }, { status: 500 });
  }
}
