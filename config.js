// QuietLead checkout configuration.
// Live checkout: PayPal hosted payment button for the $149 Safe Intake Audit Kit.
// The return URL brings the buyer back to the download page.
window.QUIETLEAD_CHECKOUT_URL = "https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=stephen%40alumni.brown.edu&item_name=QuietLead+%E2%80%94+The+Safe+Intake+Audit+Kit&amount=149.00&currency_code=USD&no_shipping=1&no_note=1&charset=utf-8&cbt=Return+to+QuietLead+to+download&return=https%3A%2F%2Fstephenchen1-prog.github.io%2Fquietlead%2Fthanks.html&cancel_return=https%3A%2F%2Fstephenchen1-prog.github.io%2Fquietlead%2F";

// Optional measurement. Leave the ID empty until a GA4 property exists for
// QuietLead; events still go to dataLayer but nothing is sent off-site.
window.QUIETLEAD_ANALYTICS = {
  ga4Id: ""
};

// Optional experiment label. The CRO keeps one test live at a time.
window.QUIETLEAD_EXPERIMENT = {
  name: "",
  variant: ""
};
