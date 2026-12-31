import json,sys,html
import os;SRC=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,SRC);import content as C
IC={'coin':'<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.5-.8-1.5-1.3-2.8-1.3-1.7 0-2.8.8-2.8 2s1.1 1.7 2.8 2 2.8.8 2.8 2-1.1 2.1-2.8 2.1c-1.3 0-2.4-.5-2.9-1.4M12 6.5v1.4M12 16.1v1.4"/>',
'trend':'<path d="M3 17l5.5-5.5 4 4L21 7"/><path d="M15 7h6v6"/>','scale':'<path d="M12 4v16M5 20h14M6 8h12M6 8l-3 6a3 3 0 0 0 6 0zM18 8l-3 6a3 3 0 0 0 6 0z"/>',
'grad':'<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2v-4M21.5 9.5v5"/>',
'shield':'<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
'sun':'<circle cx="12" cy="14" r="4"/><path d="M3 18h18M12 4v3M5.2 7.2l2 2M18.8 7.2l-2 2M2 14h3M19 14h3"/>',
'heart':'<path d="M12 20c-4-2.5-8-5.5-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4.5-4 7.5-8 10z"/><path d="M8.5 12h2l1-2 1.6 4 1-2h1.4"/>',
'family':'<circle cx="8" cy="7" r="2.6"/><circle cx="16.5" cy="8" r="2.2"/><path d="M3 19c.4-3.4 2.4-5.5 5-5.5s4.6 2.1 5 5.5M13.5 19c.3-2.7 1.6-4.4 3.2-4.4s2.9 1.7 3.3 4.4"/>',
'hand':'<path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 10V5a1.5 1.5 0 0 1 3 0v5M13 10V6a1.5 1.5 0 0 1 3 0v6.5M7 11a1.5 1.5 0 0 0-3 0v2.5c0 4 2.7 7 7 7h1c3.6 0 6-2.6 6-6V9.5a1.5 1.5 0 0 0-3 0"/>',
'home':'<path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
'build':'<rect x="4" y="3.5" width="10" height="17" rx="1"/><path d="M14 9h5.5a.5.5 0 0 1 .5.5v11H14M7 7.5h1.5M10 7.5h1.5M7 11h1.5M10 11h1.5M7 14.5h1.5M10 14.5h1.5"/>'}
AR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>'
by={a['id']:a for a in C.A}
PAGES=[a['id'] for a in C.A if not a.get('legal')]
def ic(k):return f'<span class="ic"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">{IC[k]}</svg></span>'
def card(id,big=False,d=0):
    a=by[id];return f'<a class="sc rv d{d}{" big" if big else ""}" href="/{id}/">{ic(a["ic"])}<b>{a["svc"]}</b><small>{a["card"]}</small><span class="more">להסבר המלא {AR}</span></a>'
def blk(x):
    if isinstance(x,list):return '<ul>'+''.join(f'<li>{i}</li>' for i in x)+'</ul>'
    return f'<p>{x}</p>'
def art(a):
    b=''.join(f'<h2>{h}</h2>'+''.join(blk(x) for x in xs) for h,xs in a['body'])
    if a.get('legal'):
        return f'<article id="art-{a["id"]}"><span class="acat">{a["cat"]}</span><h1>{a["title"]}</h1><p class="ald">{a["lead"]}</p>{b}<p class="disc">תמיר יצחק סוכנות לביטוח, פנסיה ופיננסים · גזית 7, פתח תקווה · 073-3348804 · office@tamirfinance.co.il</p></article>'
    return (f'<article id="art-{a["id"]}"><span class="acat">{a["cat"]}</span><h1>{a["title"]}</h1><p class="ald">{a["lead"]}</p>{b}'
            f'<div class="box"><b>בשורה התחתונה</b><p>{a["bottom"]}</p></div>'
            f'<div class="afoot"><a class="btn b1" href="#fm">לתיאום פגישת היכרות</a><a class="btn b2" href="tel:0733348804">073-3348804</a></div>'
            f'<p class="disc">המידע כללי בלבד, אינו מותאם לנתונים ולצרכים של כל אדם ואינו מהווה המלצה לפעולה. תנאי הכיסוי המחייבים הם אלה שבפוליסה ובתקנון הקופה.'
            +(" תמיר יצחק סוכנות לביטוח, פנסיה ופיננסים פועלת ברישיון סוכן פנסיוני מס' "+C.LIC+"." if a.get('lic') else '')+'</p></article>')
def kb(id,d):
    a=by[id];return f'<a class="ac rv d{d}" href="/{id}/"><span class="cv"><span>{a["cat"]}</span></span><div class="tx"><b>{a["title"]}</b><small>{a["card"]}</small><em>לקריאת הכתבה ←</em></div></a>'
MQ=['פנסיה','קרנות השתלמות','גמל להשקעה','פוליסות חיסכון','תכנון פרישה','ביטוח בריאות','ביטוח חיים','אובדן כושר עבודה','ביטוח חיים למשכנתא','הסדרים למעסיקים']
CO=['הראל', 'מגדל', 'כלל', 'הפניקס', 'הכשרה', 'איילון', 'מור בית השקעות', 'מיטב', 'אלטשולר שחם', 'ילין לפידות', 'אנליסט']
co=''.join(f'<span>{c}</span>' for c in CO)*4
col=''.join(f'<li>{c}</li>' for c in CO)
mq=''.join(f'<span>{m}</span><i></i>' for m in MQ)*2
Q=[dict(c='חיסכון פנסיוני',q='האם אתם יודעים כמה כסף צברתם בכל הקופות שלכם: פנסיה, השתלמות וגמל?',t='תמונת מצב של כל החסכונות',r='ריכוז כל הקופות לתמונה אחת הוא הבסיס לכל החלטה.',a='pension'),
 dict(c='מסלולי השקעה',q='האם בדקתם בשנה האחרונה שמסלולי ההשקעה מתאימים לגיל ולמטרות שלכם?',t='התאמת מסלולי ההשקעה',r='מסלול שנבחר לפני שנים לא בהכרח מתאים היום.',a='pension'),
 dict(c='קופות ישנות',q='האם כל הקופות שלכם פעילות ומרוכזות, בלי חשבונות ישנים ממקומות עבודה קודמים?',t='איחוד קופות לא פעילות',r='קופות מפוזרות מקשות על הניהול ועלולות לעלות יותר.',a='pension'),
 dict(c='ביטוח בריאות',q='האם יש לכם ביטוח בריאות פרטי, ואתם יודעים מה הוא כולל ומה לא?',t='בדיקת ביטוח הבריאות',r='כיסוי מותאם, בלי כפל ובלי חוסרים.',a='health'),
 dict(c='הגנה על ההכנסה',q='אם מחלה או תאונה ימנעו מכם לעבוד, יש לכם כיסוי לאובדן כושר עבודה שמתאים להכנסה שלכם?',t='כיסוי לאובדן כושר עבודה',r='הכנסה חודשית במקרה שלא ניתן לעבוד.',a='disability'),
 dict(c='הגנה על המשפחה',q='האם יש למשפחה ביטוח חיים, בנוסף לביטוח המשכנתא?',t='ביטוח חיים למשפחה',r='ביטוח המשכנתא משלם לבנק, לא למשפחה.',a='life'),
 dict(c='פרישה',q='האם אתם יודעים מה תהיה הקצבה החודשית הצפויה שלכם בפרישה?',t='הערכת הקצבה ותכנון פרישה',r='ככל שבודקים מוקדם יותר, יש יותר מקום לשפר.',a='retirement')]
FL=''.join(f'<li><a href="/{i}/">{by[i]["svc"]}</a></li>' for i in ['savings-policy','gemel','study-fund','pension','retirement','health','life','employers'])
# ---------- Google reviews ticker (manual list in reviews.json) ----------
import html as _h
_RV=json.load(open(SRC+'/reviews.json',encoding='utf-8'))
_G='<svg class="glogo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FBBC05" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.5z"/><path fill="#EA4335" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#34A853" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#4285F4" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.5z"/></svg>'
_STAR='<svg viewBox="0 0 20 20"><path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"/></svg>'
def _stars(n):return '<span class="rvst" role="img" aria-label="'+str(n)+' מתוך 5 כוכבים">'+''.join('<i aria-hidden="true">'+_STAR+'</i>' for _ in range(int(n)))+'</span>'
def _items():
    return ''.join('<li class="rvc"><div class="rvc-h">'+_stars(r['stars'])+'<b><bdi>'+_h.escape(r['name'])+'</bdi></b></div><p>'+_h.escape(r['text']).replace('\n','<br>')+'</p><small>'+_h.escape(r['date'])+' · Google</small></li>' for r in _RV['reviews'])
def hero_rating():
    cnt=_RV['count'];cs=('ביקורת אחת' if cnt==1 else f'{cnt} ביקורות')
    return f'<a class="hrv anim a5" href="#reviews" aria-label="דירוג {_RV["rating"]} מתוך 5 לפי {cs} בגוגל, מעבר לביקורות">{_G}{_stars(5)}<b>{_RV["rating"]}</b><span>· {cs} בגוגל</span></a>'
def reviews_ticker(kind):
    cnt=_RV['count'];cs=('ביקורת אחת' if cnt==1 else f'{cnt} ביקורות')
    badge=f'<a class="gbadge" href="{_RV["profile"]}" target="_blank" rel="noopener" aria-label="דירוג {_RV["rating"]} מתוך 5, {cs} ב-Google">{_G}<b>{_RV["rating"]}</b>{_stars(5)}<span>{cs}</span></a>'
    track=f'<div class="rvt-m" tabindex="0" aria-label="ביקורות לקוחות, רצועה נגללת"><div class="rvt-v"><ul class="rvt-l">{_items()}</ul><ul class="rvt-l" aria-hidden="true">{_items()}</ul></div></div>'
    links=f'<p class="rvt-f"><span>מבחר ביקורות מהפרופיל בגוגל, כפי שנכתבו.</span><a href="{_RV["profile"]}" target="_blank" rel="noopener">לכל הביקורות בגוגל</a><a class="rvt-w" href="{_RV["write"]}" target="_blank" rel="noopener">{_G}כתבו ביקורת</a></p>'
    if kind=='site':
        return f'<section class="rvt" id="reviews" aria-labelledby="rvt-h"><div class="w rvt-top"><h2 class="rvt-h" id="rvt-h">לקוחות <em>ממליצים</em></h2>{badge}</div>{track}<div class="w">{links}</div></section>\n\n'
    return f'<section class="rvt rvt-c" aria-labelledby="rvt-h"><div class="rvt-top"><h2 id="rvt-h">ביקורות ב-Google</h2>{badge}</div>{track}{links}</section>\n\n'
body=open(SRC+'/body.html',encoding='utf-8').read().replace('%REVIEWS%',reviews_ticker('site')).replace('%HRV%',hero_rating())
rep={'%MQ%':mq,'%CO%':co,'%COL%':col,'%SV_A%':''.join(card(x,big=(k<2),d=k) for k,x in enumerate(C.SV_A)),'%SV_B%':''.join(card(x,d=k) for k,x in enumerate(C.SV_B)),
'%SV_C%':''.join(card(x,d=k) for k,x in enumerate(C.SV_C)),'%SV_D%':''.join(card(x) for x in C.SV_D),'%KB%':''.join(kb(x,k%3) for k,x in enumerate(C.KB)),
'%ARTS%':''.join(art(a) for a in C.A if a.get('legal')),'%FLINKS%':FL}
for k,v in rep.items():body=body.replace(k,v)
js=open(SRC+'/app.js',encoding='utf-8').read().replace('%QDATA%',json.dumps(Q,ensure_ascii=False)).replace('%PAGES%',json.dumps(PAGES))
FC=json.load(open(SRC+'/forms.json',encoding='utf-8'));js=js.replace('%TF_FORM%',FC['endpoint']).replace('%TF_TS%',FC['turnstile_sitekey'])
css=open(SRC+'/head.css',encoding='utf-8').read()
desc='אתר תדמית יוקרתי בעברית לסוכנות ביטוח, פנסיה ופיננסים. פתיח כהה עם רקע מונפש של קווים כתומים וכחולים וכותרת ענקית, נתוני הסוכנות שעולים בגלילה, תחומי פעילות שנפתחים לכתבות מלאות, גרף שנות חיסכון, שלבי עבודה, ציר תכנון פרישה, בדיקה פיננסית אישית עם ציון, מרכז ידע וטופס פנייה למשרד.'
ld=json.dumps({"@context":"https://schema.org","@type":"InsuranceAgency","name":"תמיר יצחק סוכנות לביטוח, פנסיה ופיננסים","alternateName":"תמיר ביטוח ופיננסים","telephone":"+972-73-3348804","email":"office@tamirfinance.co.il","address":{"@type":"PostalAddress","streetAddress":"גזית 7","addressLocality":"פתח תקווה","addressCountry":"IL"},"areaServed":"IL","founder":{"@type":"Person","name":"תמיר יצחק"}},ensure_ascii=False).replace('<','\\u003c')
out=f'''<!DOCTYPE html>
<html lang="he" dir="rtl" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>תמיר יצחק סוכנות לביטוח, פנסיה ופיננסים</title>
<link rel="canonical" href="https://tamirfinance.co.il/">
<meta name="description" content="ליווי מקצועי למשפחות, ליחידים ולמעסיקים בתחומי הפנסיה, החיסכון וההשקעות, הביטוח ותכנון הפרישה.">
<meta property="og:type" content="website">
<meta property="og:locale" content="he_IL">
<meta property="og:site_name" content="תמיר ביטוח ופיננסים">
<meta property="og:url" content="https://tamirfinance.co.il/">
<meta property="og:title" content="תמיר יצחק סוכנות לביטוח, פנסיה ופיננסים">
<meta property="og:description" content="ליווי מקצועי ואישי למשפחות, ליחידים ולמעסיקים: פנסיה, חיסכון והשקעות, ביטוח ותכנון פרישה.">
<meta property="og:image" content="https://tamirfinance.co.il/og.jpg?v=1">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="תמיר ביטוח ופיננסים">
<meta name="twitter:card" content="summary_large_image">
<meta name="claude:search" content="{desc}">
<script type="application/ld+json">{ld}</script>
<style>
{css}</style>
</head>
<body>
{body}
<script>
{js}</script>
</body>
</html>'''
# keep names, address, phones and license on one line (text only, not scripts or head)
import re as _rx
_KEEP=['גזית 7, פתח תקווה','פתח תקווה','גזית 7','מור בית השקעות','אלטשולר שחם','ילין לפידות','תמיר יצחק','רשות שוק ההון','הר הביטוח']
def nobr(h):
    def fix(t):
        for k in _KEEP:t=t.replace(k,k.replace(' ','\u00a0'))
        t=_rx.sub(r'(?<![\w-])(0\d{1,2})-(\d{7})(?!\d)',lambda m:'<span class="nw">'+m.group(0)+'</span>',t)
        return t
    parts=_rx.split(r'(<head>.*?</head>|<script\b.*?</script>|<style\b.*?</style>|<[^>]+>)',h,flags=_rx.S)
    return ''.join(x if (x.startswith('<')) else fix(x) for x in parts)
open(sys.argv[1],'w',encoding='utf-8').write(nobr(out));print('built',len(out))

# ---------- standalone article pages ----------
if len(sys.argv)>2:
    import os,re as _re
    D=sys.argv[2];BASE='https://tamirfinance.co.il'
    raw=open(SRC+'/body.html',encoding='utf-8').read()
    hdr=raw[raw.index('<header id="hd">'):raw.index('</header>')+9]
    hdr=hdr.replace('<header id="hd">','<header id="hd" class="sc2" data-solid>').replace('href="#top"','href="/"').replace('aria-label="תמיר ביטוח ופיננסים, לראש העמוד"','aria-label="תמיר ביטוח ופיננסים, לדף הבית"')
    hdr=_re.sub(r'href="#(about|services|process|retirement|knowledge|check|reviews)"',r'href="/#\1"',hdr)
    ct=raw[raw.index('<section class="ct" id="contact">'):]
    ct=ct[:ct.index('</section>')+10].replace('href="#a-privacy"','href="/#a-privacy"')
    ft=raw[raw.index('<footer>'):raw.index('</footer>')+9].replace('%FLINKS%',FL).replace('%COL%',col)
    ft=_re.sub(r'href="#a-',r'href="/#a-',ft)
    tail=raw[raw.index('<button class="totop"'):].replace('href="#a-accessibility"','href="/#a-accessibility"')
    def absu(s):return s.replace('src="logo.png"','src="/logo.png"').replace('src="logo-w.png"','src="/logo-w.png"')
    pcss=css.replace('url(fonts/','url(/fonts/')+'''
.apw{max-width:860px;margin:0 auto;padding:118px 0 10px}
.apw .rbody{padding-top:18px}
.crumb{padding:0 clamp(22px,5vw,56px);font:500 14px var(--b);color:#566579}
.crumb a{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.crumb span{margin:0 6px;color:#8a99ad}
.rbody .afoot .btn{min-height:48px}
.rbody p a,.rbody li a{color:#1d4f86;text-decoration:underline;text-underline-offset:3px}
.rel{margin:8px clamp(22px,5vw,56px) 40px;padding:22px 24px;border:1px solid var(--ln);border-radius:22px;background:#f6f8fb}
.rel h2{font:700 21px/1.3 var(--d);margin:0 0 10px;color:var(--ink)}
.rel ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px 18px}
.rel a{color:#1d4f86;font-size:16.5px;line-height:1.6;text-decoration:underline;text-underline-offset:3px}
@media(max-width:560px){.apw{padding-top:92px}}
'''
    WAB='<a class="btn bwa owa" href="https://wa.me/972508883320?text=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%AA%D7%9E%D7%99%D7%A8%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A4%D7%A8%D7%98%D7%99%D7%9D" target="_blank" rel="noopener">וואטסאפ למשרד</a>'
    TOPIC={'savings-policy':'פוליסת חיסכון / גמל להשקעה','gemel':'פוליסת חיסכון / גמל להשקעה','compare':'פוליסת חיסכון / גמל להשקעה','study-fund':'בדיקת תיק פנסיוני וחיסכון','pension':'בדיקת תיק פנסיוני וחיסכון','retirement':'תכנון פרישה','health':'ביטוח בריאות / חיים / אובדן כושר','life':'ביטוח בריאות / חיים / אובדן כושר','disability':'ביטוח בריאות / חיים / אובדן כושר','mortgage':'ביטוח חיים למשכנתא','employers':'הסדר פנסיוני למעסיקים','old-pension-funds':'בדיקת תיק פנסיוני וחיסכון','inactive-pension-fund':'בדיקת תיק פנסיוני וחיסכון','har-habituach':'ביטוח בריאות / חיים / אובדן כושר','kibua-zchuyot':'תכנון פרישה','kupat-gemel-lehashkaa':'פוליסת חיסכון / גמל להשקעה'}
    def esc(s):return html.escape(s,quote=True)
    def desc(a):
        if a.get('meta'):return a['meta']
        t=_re.sub('<[^>]+>','',a['lead']).strip()
        if len(t)>158:t=t[:155].rsplit(' ',1)[0]+'…'
        return t
    for a in C.A:
        if a.get('legal'):continue
        i=a['id'];url=f'{BASE}/{i}/'
        body_a=art(a).replace(f'<article id="art-{i}">',f'<article class="rbody" id="art-{i}">',1).replace('<a class="btn b2" href="tel:0733348804">',WAB+'<a class="btn b2" href="tel:0733348804">',1)
        assert 'class="rbody"' in body_a and 'owa' in body_a
        cti=ct.replace(f'<option>{TOPIC[i]}</option>',f'<option selected>{TOPIC[i]}</option>',1)
        rel=''.join(f'<li><a href="/{x}/">{by[x]["title"]}</a></li>' for x in PAGES if x!=i)
        ldj=json.dumps([{"@context":"https://schema.org","@type":"Article","headline":a['title'],"description":desc(a),"inLanguage":"he","mainEntityOfPage":url,"author":{"@type":"Organization","name":"תמיר יצחק סוכנות לביטוח, פנסיה ופיננסים","url":BASE+'/'},"publisher":{"@type":"Organization","name":"תמיר ביטוח ופיננסים","logo":{"@type":"ImageObject","url":BASE+'/logo.png'}}},
            {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"דף הבית","item":BASE+'/'},{"@type":"ListItem","position":2,"name":a['title'],"item":url}]}],ensure_ascii=False)
        title=f'{a.get("seo") or a["title"]} | תמיר ביטוח ופיננסים'
        pj=js
        page=f'''<!DOCTYPE html>
<html lang="he" dir="rtl" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc(a))}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:locale" content="he_IL">
<meta property="og:site_name" content="תמיר ביטוח ופיננסים">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{esc(a['title'])}">
<meta property="og:description" content="{esc(desc(a))}">
<meta property="og:image" content="{BASE}/og.jpg?v=1">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{ldj}</script>
<style>
{pcss}</style>
</head>
<body>
<a class="skip" href="#top">דלג לתוכן</a>
{absu(hdr)}
<main id="top" tabindex="-1">
<div class="apw">
<nav class="crumb" aria-label="מיקום באתר"><a href="/">דף הבית</a><span aria-hidden="true">›</span>{a['cat']}</nav>
{body_a}
<nav class="rel" aria-label="מאמרים נוספים"><h2>עוד במרכז הידע</h2><ul>{rel}</ul></nav>
</div>
{cti}
</main>
{absu(ft)}
{absu(tail)}
<script>
{pj}</script>
</body>
</html>'''
        os.makedirs(f'{D}/{i}',exist_ok=True)
        open(f'{D}/{i}/index.html','w',encoding='utf-8').write(nobr(page))
    sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>'+BASE+'/</loc></url>\n'+''.join(f'<url><loc>{BASE}/{x}/</loc></url>\n' for x in PAGES)+'<url><loc>'+BASE+'/card/</loc></url>\n</urlset>\n'
    open(f'{D}/sitemap.xml','w',encoding='utf-8').write(sm)
    print('pages',len(PAGES))
    # card page
    cs=open(SRC+'/card.index.html',encoding='utf-8').read().replace('%REVIEWS%',reviews_ticker('card')).replace('%TF_FORM%',FC['endpoint']).replace('%TF_TS%',FC['turnstile_sitekey'])
    if '.nw{' not in cs: cs=cs.replace('</style>','.nw{white-space:nowrap}</style>',1)
    os.makedirs(D+'/card',exist_ok=True);open(D+'/card/index.html','w',encoding='utf-8').write(nobr(cs))
