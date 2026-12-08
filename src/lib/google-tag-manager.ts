export const GOOGLE_TAG_MANAGER_ID = "GTM-5TZBXPKV";

// GTM needs its own startup event, not the gtag.js initialization used by GA4 IDs.
export const GOOGLE_TAG_MANAGER_SCRIPT = `(function(w,d,s,l,i){
if(d.getElementById('google-tag-manager'))return;
w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.id='google-tag-manager';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GOOGLE_TAG_MANAGER_ID}');`;