<script>
  import { SITE } from '$lib/data/site.js';
  export const prerender = true;
</script>

<svelte:head>
  <title>יצירת קשר — {SITE.name}</title>
  <meta name="description" content="יצירת קשר עם עו״ד ענת לוי — רשלנות רפואית. שיחת ייעוץ ראשונית ללא עלות." />
</svelte:head>

<section class="hero">
  <div class="container">
    <p class="kicker">יצירת קשר</p>
    <h1>שיחת ייעוץ ראשונית — ללא עלות</h1>
    <p class="hero__lede">התקשרו ב־WhatsApp, בטלפון, או באימייל. נחזור אליכם בתוך 24 שעות.</p>
    <div class="hero__cta-row">
      <a class="btn btn--whatsapp" href="https://wa.me/{SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp · {SITE.phoneAnat}</a>
      <a class="btn btn--alert" href="tel:{SITE.phoneOfficeIntl}">{SITE.phoneOffice}</a>
      <a class="btn btn--ghost" href="tel:{SITE.phoneAnatIntl}">{SITE.phoneAnat}</a>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container container--readable">
    <div class="prose">
      <h2>מה כדאי להכין מראש</h2>
      <ul>
        <li>תיאור קצר של המקרה — מה קרה, מתי, מי טיפל</li>
        <li>תיק רפואי או חלק רלוונטי ממנו (אם יש)</li>
        <li>תיעוד של ההשלכות — מה נוצר כתוצאה מהרשלנות החשודה</li>
        <li>שאלה ספציפית או מטרה</li>
      </ul>

      <h2>מה תקבלו בשיחה</h2>
      <ul>
        <li>הערכה כנה של הסיכויים</li>
        <li>הסבר על השלבים — חוות דעת, הליך משפטי, לוח זמנים</li>
        <li>הערכת עלויות (אם נדרש ליווי)</li>
        <li>תשובה ברורה: ״כדאי״ או ״לא כדאי״</li>
      </ul>

      <h2>פרטי המשרד</h2>
      <p>
        <strong>משרד עו״ד איתי וענת לוי</strong><br>
        {SITE.address.street}<br>
        {SITE.address.building}<br>
        {SITE.address.city} {SITE.address.postalCode}<br>
        <br>
        שעות פעילות: {SITE.hours}<br>
        טלפון משרד: {SITE.phoneOffice}<br>
        ענת ישיר: {SITE.phoneAnat}<br>
        אימייל: {SITE.email}
      </p>
    </div>
  </div>
</section>
