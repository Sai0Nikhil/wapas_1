// Vercel Serverless Function: Sarvam AI Integration for Wapas Merchant OS

export default async function handler(req, res) {
  // 1. Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, api-subscription-key'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only POST allowed
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // 2. Resolve Sarvam API Key from Vercel Environment Variables
  const apiKey =
    process.env.SARVAM_API_KEY ||
    process.env.VITE_SARVAM_API_KEY ||
    process.env.SARVAM_KEY ||
    req.headers['api-subscription-key'] ||
    '';

  const { action, message, language = 'hi', text, existing_customers = [], store_context = {} } = req.body || {};

  // If no API key configured in Vercel yet, inform client gracefully
  if (!apiKey) {
    return res.status(200).json({
      configured: false,
      message: 'SARVAM_API_KEY is not set in Vercel environment variables yet.',
      fallback: true
    });
  }

  try {
    // -------------------------------------------------------------
    // ACTION 1: Sarkar AI Copilot Chat (Multi-lingual Conversational)
    // -------------------------------------------------------------
    if (action === 'chat' || message) {
      const userPrompt = message || text || '';
      const langNames = { hi: 'Hindi', te: 'Telugu', ta: 'Tamil', en: 'English' };
      const targetLang = langNames[language] || 'Hindi';

      const systemPrompt = `You are "Sarkar", an intelligent, empathetic digital assistant for Indian Kirana grocery store owners.
You speak fluently and naturally in ${targetLang}.
You help merchants track daily hisaab (revenue), pending bahi-khata credit, customer relationships, and inventory restocking.
Keep answers concise, actionable, and friendly for a busy grocery shop owner.
Format currency with ₹ (e.g. ₹250).

Store Context:
- Active Customer Khata Balances: Ramesh Kumar (₹450), Suresh Gowda (₹1,240), Priya Traders (₹3,850), Girish Hegde (₹680), Ananya Sharma (₹920).
- Total Outstanding Credit: ₹7,140 across 5 accounts.
- Today's Simulated POS & Recovery Sales: ₹14,850.
- Low Stock Items: Aashirvaad Chakki Atta 5kg (18 bags left), Tata Toor Dal 1kg (14 bags left).`;

      const response = await fetch('https://api.sarvam.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-subscription-key': apiKey
        },
        body: JSON.stringify({
          model: 'sarvam-2b',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.3,
          max_tokens: 450
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Sarvam API error:', response.status, errorText);
        return res.status(200).json({
          configured: true,
          ok: false,
          fallback: true,
          error: `Sarvam API returned status ${response.status}`
        });
      }

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content || '';

      // Check if answer recommends restock
      let proposal = null;
      if (userPrompt.toLowerCase().includes('stock') || userPrompt.toLowerCase().includes('atta') || userPrompt.toLowerCase().includes('mal')) {
        proposal = {
          title: 'सप्लायर इनवॉइस: 10 पैकेट आशीर्वाद आटा जोड़ें?',
          desc: 'होलसेलर दर ₹210/पैकेट · इन्वेंट्री में +10 स्टॉक अपडेट करें।',
          actionName: 'Accept & Update Stock'
        };
      }

      return res.status(200).json({
        configured: true,
        ok: true,
        provider: 'sarvam',
        model: 'sarvam-2b',
        reply,
        proposal
      });
    }

    // -------------------------------------------------------------
    // ACTION 2: Voice Bol-Khata Semantic Extraction
    // -------------------------------------------------------------
    if (action === 'parse_voice' || text) {
      const spokenText = text || '';
      const prompt = `Extract Indian Kirana grocery ledger entry from this spoken vernacular sentence:
"${spokenText}"

Customer names to match if applicable: ${existing_customers.map(c => c.name).join(', ')}

Return ONLY a strict JSON object with this exact schema (no markdown, no extra explanation):
{
  "customer_name": "Name of customer",
  "debit_amount": 0,
  "credit_amount": 0,
  "net_amount": 0,
  "note": "brief summary of goods or settlement"
}`;

      const response = await fetch('https://api.sarvam.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-subscription-key': apiKey
        },
        body: JSON.stringify({
          model: 'sarvam-2b',
          messages: [
            { role: 'system', content: 'You are a strict JSON extractor for Indian Kirana credit ledgers.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.1,
          max_tokens: 250
        })
      });

      if (!response.ok) {
        return res.status(200).json({ configured: true, ok: false, fallback: true });
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content?.trim() || '';

      // Extract JSON block
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        parsed.net_amount = (parsed.debit_amount || 0) - (parsed.credit_amount || 0);
        return res.status(200).json({
          configured: true,
          ok: true,
          provider: 'sarvam',
          ...parsed
        });
      }

      return res.status(200).json({ configured: true, ok: false, fallback: true });
    }

    return res.status(400).json({ error: 'Unknown action specified' });
  } catch (error) {
    console.error('Handler error:', error);
    return res.status(200).json({
      configured: true,
      ok: false,
      fallback: true,
      error: error.message
    });
  }
}
