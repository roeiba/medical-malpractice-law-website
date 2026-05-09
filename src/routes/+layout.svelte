<script>
  import '../app.css';
  import { SITE } from '$lib/data/site.js';
  let { children } = $props();
</script>

<svelte:head>
  <meta name="description" content={SITE.description} />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content={SITE.locale} />
  <meta property="og:site_name" content={SITE.nameLong} />
</svelte:head>

<header class="site-header">
  <div class="container site-header__inner">
    <a class="site-brand" href="/">
      <span class="site-brand__name">רשלנות רפואית</span>
      <span class="site-brand__tag">עו״ד ענת לוי</span>
    </a>
    <button class="nav-toggle" aria-label="פתח תפריט" onclick={() => document.querySelector('.site-nav').classList.toggle('is-open')}>☰</button>
    <nav class="site-nav" aria-label="ניווט ראשי">
      <a href="/">בית</a>
      <a href="/pillars/delayed-diagnosis/">אבחון מאוחר</a>
      <a href="/pillars/birth-injuries/">נזקי לידה</a>
      <a href="/pillars/surgical-complications/">סיבוכי ניתוח</a>
      <a href="/pillars/medication-errors/">טעויות תרופתיות</a>
      <a href="/about/">על המשרד</a>
      <a class="site-nav__cta" href="/contact/">לתיאום פגישה</a>
    </nav>
  </div>
</header>

<main>
  {@render children()}
</main>

<footer class="site-footer">
  <div class="container">
    <div class="site-footer__grid">
      <div>
        <h4>{SITE.nameLong}</h4>
        <p>אתר התחום של עו״ד ענת לוי לרשלנות רפואית. אבחון מאוחר, נזקי לידה, סיבוכי ניתוחים, טעויות תרופתיות. ייצוג בתביעות מורכבות מול בתי חולים וקופות חולים.</p>
        <p style="margin-top: 14px; font-size: 12px; color: var(--ink-mute);">המידע באתר אינו מהווה ייעוץ משפטי. כל מקרה נבחן לגופו.</p>
      </div>
      <div>
        <h4>תחומי האתר</h4>
        <ul>
          <li><a href="/pillars/delayed-diagnosis/">אבחון מאוחר</a></li>
          <li><a href="/pillars/birth-injuries/">נזקי לידה</a></li>
          <li><a href="/pillars/surgical-complications/">סיבוכי ניתוח</a></li>
          <li><a href="/pillars/medication-errors/">טעויות תרופתיות</a></li>
          <li><a href="/pillars/expert-opinions/">חוות דעת רפואית</a></li>
          <li><a href="/spokes/">כל הנושאים</a></li>
        </ul>
      </div>
      <div>
        <h4>יצירת קשר</h4>
        <ul>
          <li><strong style="color: var(--crimson-light);">עו״ד ענת לוי</strong></li>
          <li>משרד: <a href="tel:{SITE.phoneOfficeIntl}">{SITE.phoneOffice}</a></li>
          <li>ישיר: <a href="tel:{SITE.phoneAnatIntl}">{SITE.phoneAnat}</a></li>
          <li>WhatsApp: <a href="https://wa.me/{SITE.whatsapp}" target="_blank" rel="noopener">{SITE.phoneAnat}</a></li>
          <li>{SITE.address.street}, {SITE.address.city}</li>
        </ul>
      </div>
    </div>
    <div class="site-footer__attribution">
      <small>אתר ממשרד עו״ד איתי וענת לוי · <a href={SITE.mothership} rel="noopener">disability-law-israel.co.il</a></small>
    </div>
  </div>
</footer>
