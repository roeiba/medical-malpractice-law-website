<script>
  import { SITE } from '$lib/data/site.js';
  let { data } = $props();
  let { pillar, content } = $derived(data);
</script>

<svelte:head>
  <title>{pillar.title} — {SITE.name}</title>
  <meta name="description" content={pillar.summary} />
  <link rel="canonical" href="{SITE.url}/pillars/{pillar.slug}/" />
</svelte:head>

<article>
  <header class="article__hero">
    <div class="container container--readable">
      <p class="article__breadcrumb">
        <a href="/">בית</a> ← {pillar.title}
      </p>
      <p class="kicker">{pillar.kicker}</p>
      <h1>{pillar.title}</h1>
      <p class="lede">{pillar.summary}</p>
      <p class="article__byline">
        מחבר: <strong>עו״ד ענת לוי</strong> · ינואר 2026
      </p>
    </div>
  </header>

  <section class="article">
    <div class="container container--readable">
      <div class="prose">
        {@html content.body}

        <h2>דוגמאות נפוצות</h2>
        <ul>
          {#each pillar.examples as example}
            <li>{example}</li>
          {/each}
        </ul>

        <h2>מקור משפטי</h2>
        <div class="statute">
          <span class="statute__label">חוק / פסיקה</span>
          {pillar.statute}
        </div>
      </div>
    </div>
  </section>

  <section class="section section--clinical">
    <div class="container">
      <aside class="cta-card">
        <p class="kicker">לתיאום שיחת ייעוץ</p>
        <h3>נבחן את התיק שלכם — ללא עלות</h3>
        <p>אם יש לכם חשד לרשלנות רפואית בתחום זה — שלחו את התיק הרפואי, ואנחנו נחזור עם הערכה ראשונית.</p>
        <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;">
          <a class="btn btn--alert" href="/contact/">לטופס פנייה</a>
          <a class="btn btn--whatsapp" href="https://wa.me/{SITE.whatsapp}?text=שלום+ענת,+אני+פונה+דרך+אתר+רשלנות+רפואית" target="_blank" rel="noopener">WhatsApp · {SITE.phoneAnat}</a>
        </div>
      </aside>
    </div>
  </section>
</article>
