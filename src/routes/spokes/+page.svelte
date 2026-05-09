<script>
  import { SITE, SPOKES } from '$lib/data/site.js';
  export const prerender = true;
</script>

<svelte:head>
  <title>כל הנושאים — {SITE.name}</title>
  <meta name="description" content="רשימת המאמרים המעמיקים באתר רשלנות רפואית — אבחון מאוחר, נזקי לידה, סיבוכי ניתוח, חוות דעת מומחה, תקופת התיישנות, ועוד." />
</svelte:head>

<section class="hero">
  <div class="container">
    <p class="kicker">ספריית התוכן</p>
    <h1>כל הנושאים בתחום רשלנות רפואית</h1>
    <p class="hero__lede">מאמרים מעמיקים בכל היבטי התחום — מהוכחת רשלנות, דרך תקופת ההתיישנות, חישוב פיצויים, ובחירת הנתבע הנכון.</p>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="spoke-list">
      {#each SPOKES as s}
      <a href="/spokes/{s.slug}/">
        <span>{s.title}</span>
        <span class="spoke-arrow">←</span>
      </a>
      {/each}
    </div>
  </div>
</section>
