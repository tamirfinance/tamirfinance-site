// Google reviews for the site and the card, read live from Google Places API (New).
// Google's Places policies do not allow caching review content, so every call goes to Google
// and the response is sent with no-store. Cost control: the daily request cap is set on the
// API in Google Cloud (Quotas), and the page only asks when the reviews block comes into view.
// Secrets (Cloudflare Pages > Settings > Variables, encrypted): PLACES_KEY, PLACE_ID.
const H = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const out = (o) => new Response(JSON.stringify(o), { headers: H });

// Preview only (never on the live domain): today's 4 reviews as Google Maps showed them on 30.12.2026,
// so the design can be checked before the Google Cloud key exists.
const DEMO = {
  ok: true, demo: true, rating: 5, count: 4, uri: '',
  reviews: [
    { name: 'mor shalom', stars: 5, when: 'לפני שעה', text: 'אליפות! שירות מהלב, תמיד זמין לי לשאלות ותמיד מגביל בסבלנות. ממליצה מכל הלב' },
    { name: 'Michal Rivlin', stars: 5, when: 'לפני שעה', text: 'ממליצה בחום! סוכן ביטוח מקצועי, מסור ואכפתי. תמיד זמין, קשוב וסבלני, מעניק יחס אישי ותחושה שיש על מי לסמוך. תודה על הליווי  ועל השירות מכל הלב! 🌷' },
    { name: 'Harel Hout', stars: 5, when: 'לפני שעה', text: 'תמיר מלווה אותי כבר כמה שנים בתחום הביטוחים והפנסיוני.\nמקצועי, אמין, זמין ותמיד מסביר הכול בגובה העיניים. כיף לדעת שיש על מי לסמוך. ממליץ בחום!' },
    { name: 'miriam rozental', stars: 5, when: 'לפני שעה', text: 'אדם אדיב, מקצועי,קשוב  וזמין תמיד' }
  ]
};

export async function onRequestGet({ request, env }) {
  const host = new URL(request.url).hostname;
  const live = host === 'tamirfinance.co.il' || host === 'www.tamirfinance.co.il';
  if (env.PLACES_KEY && env.PLACE_ID) {
    try {
      const r = await fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(env.PLACE_ID) + '?languageCode=he', {
        headers: { 'X-Goog-Api-Key': env.PLACES_KEY, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews' }
      });
      if (!r.ok) return out({ ok: false, status: r.status });
      const j = await r.json();
      return out({
        ok: true, rating: j.rating || 0, count: j.userRatingCount || 0, uri: j.googleMapsUri || '',
        reviews: (j.reviews || []).map((v) => ({
          name: (v.authorAttribution || {}).displayName || '',
          photo: (v.authorAttribution || {}).photoUri || '',
          author: (v.authorAttribution || {}).uri || '',
          stars: v.rating || 0,
          when: v.relativePublishTimeDescription || '',
          // show the review as written (original language), never Google's translation
          text: ((v.originalText || v.text || {}).text) || '',
          uri: v.googleMapsUri || ''
        }))
      });
    } catch (e) { return out({ ok: false }); }
  }
  if (!live) return out(DEMO);
  return out({ ok: false });
}
