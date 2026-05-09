<script>
  import { SITE } from '$lib/data/site.js';
  let { data } = $props();
  let { spoke, body, pillar } = $derived(data);
</script>

<svelte:head>
  <title>{spoke.title} — {SITE.name}</title>
  <meta name="description" content={spoke.lede} />
</svelte:head>

<article>
  <header class="article__hero">
    <div class="container container--readable">
      <p class="article__breadcrumb">
        <a href="/">בית</a>
        {#if pillar} ← <a href="/pillars/{pillar.slug}/">{pillar.title}</a>{/if}
        ← {spoke.title}
      </p>
      <h1>{spoke.title}</h1>
      <p class="lede">{spoke.lede}</p>
      <p class="article__byline">
        מחבר: <strong>עו״ד ענת לוי</strong> · ינואר 2026
      </p>
    </div>
  </header>

  <section class="article">
    <div class="container container--readable">
      <div class="prose">
        {@html body}
      </div>
    </div>
  </section>

  <section class="section section--clinical">
    <div class="container">
      <aside class="cta-card">
        <p class="kicker">לתיאום שיחת ייעוץ</p>
        <h3>שיחה ראשונית — ללא עלות</h3>
        <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;">
          <a class="btn btn--alert" href="/contact/">לטופס פנייה</a>
          <a class="btn btn--whatsapp" href="https://wa.me/{SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp · {SITE.phoneAnat}</a>
        </div>
      </aside>
    </div>
  </section>
</article>
