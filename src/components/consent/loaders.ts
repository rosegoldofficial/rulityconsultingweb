'use client';
import type { ConsentState } from '@/lib/consent';
import { TRACKING } from '@/lib/tracking';
import { gtmSnippet } from './headScript';

const loaded = new Set<string>();

function inject(id: string, code: string | { src: string; async?: boolean }) {
  if (loaded.has(id) || document.getElementById(id)) return;
  loaded.add(id);
  const s = document.createElement('script');
  s.id = id;
  if (typeof code === 'string') s.text = code;
  else {
    s.src = code.src;
    s.async = code.async ?? true;
  }
  document.head.appendChild(s);
}

/**
 * Ładuje skrypty dostawców zgodnie ze zgodą.
 * Gdy ustawiony jest GTM – ładujemy tylko GTM (resztę tagów konfiguruje się w GTM z regułami zgody).
 * Bez GTM – ładujemy bezpośrednio te narzędzia, dla których podano ID w zmiennych środowiskowych.
 */
export function applyLoaders(state: ConsentState) {
  const anyGranted = state.analytics || state.marketing || state.preferences;

  if (TRACKING.gtm) {
    if (TRACKING.consentMode === 'basic' && anyGranted) inject('gtm', gtmSnippet(TRACKING.gtm));
    return;
  }

  if (state.analytics && TRACKING.ga4) {
    inject('ga4-lib', { src: `https://www.googletagmanager.com/gtag/js?id=${TRACKING.ga4}` });
    inject('ga4-cfg', `gtag('js',new Date());gtag('config','${TRACKING.ga4}',{send_page_view:false});${TRACKING.googleAds ? `gtag('config','${TRACKING.googleAds}');` : ''}`);
  }
  if (state.analytics && TRACKING.clarity) {
    inject('clarity', `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${TRACKING.clarity}");window.clarity('consent');`);
  }
  if (state.analytics && TRACKING.hotjar) {
    inject('hotjar', `(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${TRACKING.hotjar},hjsv:6};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`);
  }
  if (state.marketing && TRACKING.meta) {
    inject('meta-pixel', `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('consent','grant');fbq('init','${TRACKING.meta}');fbq('track','PageView');`);
  }
  if (state.marketing && TRACKING.linkedin) {
    inject('linkedin', `_linkedin_partner_id="${TRACKING.linkedin}";window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];window._linkedin_data_partner_ids.push(_linkedin_partner_id);(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];var b=document.createElement("script");b.type="text/javascript";b.async=true;b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";s.parentNode.insertBefore(b,s);})(window.lintrk);`);
  }
  if (state.marketing && TRACKING.tiktok) {
    inject('tiktok', `!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=r;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var a=document.createElement("script");a.type="text/javascript";a.async=!0;a.src=r+"?sdkid="+e+"&lib="+t;var s=document.getElementsByTagName("script")[0];s.parentNode.insertBefore(a,s)};ttq.load('${TRACKING.tiktok}');ttq.page();}(window,document,'ttq');`);
  }
  if (state.marketing && TRACKING.uet) {
    inject('ms-uet', `(function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],f=function(){var o={ti:"${TRACKING.uet}",enableAutoSpaTracking:true};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")},n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)},i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})(window,document,"script","//bat.bing.com/bat.js","uetq");window.uetq.push('consent','default',{'ad_storage':'granted'});`);
  }
  // wycofanie zgody dla pikseli już załadowanych w tej sesji
  if (!state.marketing && window.fbq) window.fbq('consent', 'revoke');
}
