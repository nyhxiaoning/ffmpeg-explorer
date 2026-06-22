<script>
  import { locale, setLocale } from './i18n/i18n.js';
  
  function toggleLocale() {
    const newLocale = $locale === 'en' ? 'zh' : 'en';
    setLocale(newLocale);
  }
</script>

<button class="lang-switch" on:click={toggleLocale}>
  {$locale === 'en' ? '中文' : 'EN'}
</button>

<style>
  .lang-switch {
    padding: 5px 10px;
    font-size: 14px;
    cursor: pointer;
    border: 1px solid var(--b1);
    background-color: white;
    border-radius: 4px;
  }
  
  .lang-switch:hover {
    background-color: var(--b2);
  }
</style>