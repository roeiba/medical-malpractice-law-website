<script>
  import { SITE, PILLARS } from '$lib/data/site.js';
</script>

<svelte:head>
  <title>{SITE.name}</title>
  <meta name="description" content={SITE.description} />
  <link rel="canonical" href={SITE.url} />
</svelte:head>

<section class="hero">
  <div class="container">
    <p class="kicker">אתר התחום של עו״ד ענת לוי</p>
    <h1>רשלנות רפואית — תיקים שבהם חוות דעת מומחה היא ההבדל בין כלום למיליונים</h1>
    <p class="hero__lede">
      תביעות רשלנות רפואית הן הסוג המורכב והרגיש ביותר בעולם דיני הנזיקין. הראיה אינה ויזואלית, האמת המקצועית מורכבת, וההליך לוקח שנים. אבל בתיקים האלה — הרבה יותר מבכל סוג תיק אחר — איכות ההכנה והיסודיות של חוות הדעת קובעות את התוצאה.
    </p>
    <div class="hero__cta-row">
      <a class="btn btn--alert" href="/contact/">לתיאום שיחת ייעוץ</a>
      <a class="btn btn--ghost" href="#five-pillars">לחמשת התחומים</a>
      <a class="btn btn--whatsapp" href="https://wa.me/{SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp ישיר</a>
    </div>
  </div>
</section>

<section class="section section--white" id="five-pillars">
  <div class="container">
    <div class="section__head section__head--centered">
      <p class="kicker">חמשת התחומים שאנחנו מטפלים בהם</p>
      <h2>סוגי התיקים — מה אנחנו רואים בפרקטיקה</h2>
      <p class="lede" style="margin-inline: auto; max-width: 720px;">
        כל סוג תיק רשלנות הוא פרקטיקה משלו. הראיות שונות, המומחים שונים, הסיכויים שונים. ההיכרות עם הסוג מאפשרת אסטרטגיה מדויקת.
      </p>
    </div>

    <div class="pillar-grid">
      {#each PILLARS as p}
      <article class="pillar-card">
        <span class="pillar-card__num">{p.ordinal}</span>
        <h3 class="pillar-card__title">{p.title}</h3>
        <p class="pillar-card__summary">{p.summary}</p>
        <a href="/pillars/{p.slug}/" class="pillar-card__cta">למאמר המלא ←</a>
      </article>
      {/each}
    </div>
  </div>
</section>

<section class="section section--clinical">
  <div class="container">
    <div class="section__head">
      <p class="kicker">המקור המשפטי</p>
      <h2>החוקים שמסדירים את התחום</h2>
    </div>

    <div class="prose" style="max-width: 880px;">
      <div class="statute">
        <span class="statute__label">חוק יסוד</span>
        <strong>פקודת הנזיקין [נוסח חדש]</strong> — סעיפים 35-36 קובעים את עוולת הרשלנות בכלל, ובאופן ספציפי את ״רשלנות מקצועית״. כל תביעה ברשלנות רפואית מבוססת על ההגדרות שכאן.
      </div>
      <div class="statute">
        <span class="statute__label">זכויות החולה</span>
        <strong>חוק זכויות החולה, התשנ״ו-1996</strong> — סעיפים 13-15 (חובת בדיקה ויידוע), סעיף 17 (חובת רישום מלא בתיק רפואי). הרשלנות נמדדת לעיתים מול הסטנדרטים שכאן.
      </div>
      <div class="statute">
        <span class="statute__label">תקופת התיישנות</span>
        <strong>חוק ההתיישנות, התשי״ח-1958, סעיף 89</strong> — תקופת ההתיישנות ברשלנות רפואית היא <strong>7 שנים מיום הגילוי</strong>, לא מיום הטיפול. ״גילוי״ הוא מושג משפטי דק.
      </div>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="section__head">
      <p class="kicker">למה דווקא משרד עו״ד איתי וענת לוי</p>
      <h2>ניסיון עמוק, רשת מומחים, גישה אישית</h2>
    </div>
    <div class="prose" style="max-width: 880px;">
      <p>עו״ד ענת לוי מובילה את תחום הרשלנות הרפואית במשרד עו״ד איתי וענת לוי. המשרד עוסק בדיני נכות, נזקי גוף ורשלנות רפואית מאז 2010, עם ניסיון מקיף בתיקים מורכבים מול בתי חולים בצפון ובמרכז הארץ.</p>
      <p>אנחנו עובדים עם רשת רחבה של מומחים רפואיים — אורתופדים, נוירולוגים, אונקולוגים, מיילדים, קרדיולוגים — שיודעים לכתוב חוות דעת איכותיות. הניסיון איתם, והיכולת לתאם בין חוות דעת לבין האסטרטגיה המשפטית, היא הכלי שמייחד אותנו.</p>
      <p>אנחנו לא לוקחים תיקים אם לא שווה לקחת אותם. שיחת ייעוץ ראשונית — ללא עלות. תשובה כנה: ״כדאי לתבוע״ או ״לא כדאי לתבוע״. כשהתשובה היא לא, אנחנו מסבירים למה.</p>
    </div>
  </div>
</section>

<section class="section section--clinical">
  <div class="container">
    <aside class="cta-card">
      <p class="kicker">לתיאום שיחת ייעוץ</p>
      <h3>שיחה ראשונית — ללא עלות</h3>
      <p>אם אתם חושדים שהיתה רשלנות רפואית — אבחון מאוחר, סיבוך לא צפוי, נזק לידה, טעות בטיפול — נשמח לבחון את התיק. ללא עלות, ללא לחץ.</p>
      <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;">
        <a class="btn btn--alert" href="/contact/">לטופס פנייה</a>
        <a class="btn btn--whatsapp" href="https://wa.me/{SITE.whatsapp}?text=שלום+ענת,+אני+פונה+דרך+אתר+רשלנות+רפואית" target="_blank" rel="noopener">WhatsApp · {SITE.phoneAnat}</a>
        <a class="btn btn--ghost" href="tel:{SITE.phoneOfficeIntl}">{SITE.phoneOffice}</a>
      </div>
    </aside>
  </div>
</section>
