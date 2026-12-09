import { CONSENT_COOKIE, CONSENT_VERSION } from '@/lib/consent';
import { TRACKING } from '@/lib/tracking';

/**
 * Skrypt wstawiany na samym początku <head> – zanim załaduje się cokolwiek innego.
 * 1) tworzy dataLayer i gtag(),
 * 2) ustawia domyślne sygnały Consent Mode v2 na „denied” (poza security_storage),
 * 3) jeśli użytkownik już wcześniej zdecydował – od razu wysyła „update”.
 */
export function consentHeadScript() {
  return `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);
(function(){try{var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([^;]*)/);var r=m?decodeURIComponent(m[1]):localStorage.getItem('${CONSENT_COOKIE}');if(!r)return;var c=JSON.parse(r);if(c.v!==${CONSENT_VERSION})return;var s=c.state,g=function(b){return b?'granted':'denied'};
gtag('consent','update',{ad_storage:g(s.marketing),ad_user_data:g(s.marketing),ad_personalization:g(s.marketing),analytics_storage:g(s.analytics),functionality_storage:g(s.preferences),personalization_storage:g(s.preferences)});
dataLayer.push({event:'consent_restored',consent_analytics:s.analytics,consent_marketing:s.marketing,consent_preferences:s.preferences});}catch(e){}})();
${TRACKING.gtm && TRACKING.consentMode === 'advanced' ? gtmSnippet(TRACKING.gtm) : ''}
`.trim();
}

export function gtmSnippet(id: string) {
  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`;
}
