/**
 * H&R Executive Chauffeur Services (ridewithhr.com) content settings
 * -----------------------------
 * Keep business details here so they can be updated without changing the layout.
 * Empty values intentionally keep unconfirmed details off the public site.
 */
window.RIDE_WITH_HR = {
  business: {
    legalName: "", // registered legal name to be confirmed by the client
    brandName: "H&R Executive Chauffeur Services",
    email: "renee@ridewithhr.com", // for enquiry emails and the site's contact links. FormSubmit needs a one-time activation click in this inbox.
    phone: "+12462312679", // +1 (246) 231-2679 takes calls too (Juwan, 14 Oct 2026). Hard-coded as tel: links in the footers and on enquire.html.
    whatsapp: "12462312679", // +1 (246) 231-2679, digits only for wa.me links (from Juwan, 14 Oct 2026). Also hard-coded in each page's footer and floating button.
    website: "https://ridewithhr.com", // live domain (GitHub Pages custom domain, Oct 2026)
  },
  booking: {
    // "email-direct" emails each enquiry straight to business.email through FormSubmit and confirms on the page,
    // offering WhatsApp only if sending fails (Juwan, 20 Oct 2026: "push all requests to the email").
    // "whatsapp" opens WhatsApp with the enquiry ready to send; "email" opens a mail to business.email;
    // "preview" only shows a copyable summary.
    mode: "email-direct",
    // Another address to copy each enquiry email to (empty = none).
    emailCc: "",
    emailCopy: true, // in "whatsapp" mode, also email a copy through FormSubmit (needs a one-time activation click in that inbox)
    paymentEnabled: false,
    // The H&R app server (prepared 20 Oct 2026). Empty = switched off.
    // appIntake: each enquiry also goes to the app's back office, beside the email; the guest's confirmation
    // shows if either arrives. Switched on 28 Oct 2026 (Juwan: website requests into the back office as well as the email).
    // visitBeacon: cookieless visitor counting for the back office's Website visitors page (no IPs stored).
    // Switched on 2 Nov 2026 (Juwan: "why can't we see that in back office"), with its paragraph on privacy.html.
    appIntake: "https://app.ridewithhr.com/api/public/enquiries",
    visitBeacon: "https://app.ridewithhr.com/api/public/hit",
    // No prices on the site (Juwan, 18 Oct 2026): the owner prices each journey after the request.
    // Prices stay in the private notes repo (docs/pricing.md).
    arrivalMeetAndGreet: true, // every airport arrival includes a meet-and-greet
  },
  reviews: {
    // Guest reviews (reviews.html, 28 Oct 2026). Guests write them on the page; they go to the H&R app,
    // and only the ones the office publishes show here. Empty = switched off: the page says reviews open soon.
    // Switched on 28 Oct 2026 (Juwan: "get it live"), once the app server had the reviews update.
    // Empty it to switch the reviews off again.
    api: "https://app.ridewithhr.com/api/public/reviews",
    // The Happy Moments gallery (30 Oct 2026): photos the office adds in the back office, each with the
    // agreement of the people in it, shown once published. Empty = the gallery shows its empty state.
    gallery: "https://app.ridewithhr.com/api/public/gallery",
    // Tripadvisor: the listing ("H&R Executive Chauffeur Services") was approved on 28 Oct 2026 and linked here on
    // 22 Nov 2026 (Juwan: "Yes, add it", "and link the reviews as well"). Empty tripadvisorUrl hides the section.
    // The same listing address is in every page's footer and in the structured data's sameAs.
    // tripadvisorReviewUrl is the listing's own "Write a review" page. tripadvisorWidget is optional: the script
    // address from Tripadvisor's "Review snippets" widget code (https://www.jscache.com/wejs?...); add Tripadvisor
    // to the privacy notice when the widget goes on. Plain links load nothing from Tripadvisor.
    tripadvisorUrl: "https://www.tripadvisor.com/Attraction_Review-g147263-d34760659-Reviews-H_R_Executive_Chauffeur_Services-Bridgetown_Saint_Michael_Parish_Barbados.html",
    tripadvisorReviewUrl: "https://www.tripadvisor.com/UserReviewEdit-g147263-d34760659-H_R_Executive_Chauffeur_Services-Bridgetown_Saint_Michael_Parish_Barbados.html",
    tripadvisorWidget: "",
  },
  fleet: [
    {
      year: "2025",
      make: "Mercedes-Benz",
      model: "EQE SUV",
      relationship: "company-owned",
      availability: "confirm-per-journey",
      imageType: "licensed-reference",
    },
    { year: "2026", make: "BMW", model: "iX", relationship: "company-owned" }, // her company fleet (Renee via Juwan, 20 Oct 2026); year from her proposal
    { year: "2025", make: "BMW", model: "i5 (white)", relationship: "proposal-listed-to-confirm" },
    { year: "2026", make: "BMW", model: "i5 (charcoal)", relationship: "company-owned" }, // her own car (Juwan, 17 Oct 2026); 2026 model (Juwan, 19 Oct 2026)
    {
      year: "2025",
      make: "Mercedes-Benz",
      model: "EQS SUV",
      relationship: "fleet-option-to-confirm", // not hers: her only Mercedes is the EQE SUV (Juwan, 19 Oct 2026)
      availability: "confirm-per-journey",
      imageType: "licensed-reference",
    },
    { year: "", make: "Mercedes-Benz", model: "EQE sedan", relationship: "proposal-listed-to-confirm" },
    { year: "", make: "Range Rover", model: "Sport", relationship: "proposal-listed-to-confirm" },
    { year: "", make: "Toyota", model: "Hiace", relationship: "company-owned" }, // her company fleet (Renee via Juwan, 20 Oct 2026)
    // The Nissan Serena is a luggage vehicle, not a passenger fleet vehicle (Juwan, 14 Oct 2026).
  ],
};
