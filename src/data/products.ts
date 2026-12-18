// Public services and Google Play listing checked 18 December 2026.
// Neto Group's App Store badges still have no verified destination.
export const productLinks = {
  website: "https://netogroup.ai/",
  googlePlay:
    "https://play.google.com/store/apps/details?id=com.netogroupnp.app",
  appStore: null as string | null,
};

// Use the same candidate for a stage image and its gallery preview so the
// gallery can reuse the decoded screenshot when a chapter has been visited.
export const productImageSizes =
  "(max-width: 700px) 94vw, (max-width: 1400px) 50vw, 700px";

export const productFeatures = [
  {
    id: "study",
    label: "Study abroad",
    topic: "Education & test booking",
    title: "Your education. A bigger world.",
    description:
      "Choose a country, explore universities and compare courses. Find support for your application and book an IELTS or PTE test.",
    detail:
      "Follow your application from the first inquiry to the offer letter, with guidance on the documents you need along the way.",
    image: "/images/products/app-study.webp",
    alt: "Neto Group study destinations and Australian university search",
    color: "#d7ef44",
    link: "services/study-abroad/",
    action: "Explore study abroad",
  },
  {
    id: "travel",
    label: "Travel",
    topic: "Flights, hotels & tours",
    title: "Go further.",
    description:
      "Explore destinations, compare flight options and find a hotel or tour that fits your trip.",
    detail:
      "Planning a longer stay? Check visa requirements and get help preparing your documents before you leave.",
    image: "/images/products/app-travel.webp",
    alt: "Neto Group travel home screen with flight and hotel options",
    color: "#78decd",
    link: "services/travel-tour/",
    action: "Explore travel services",
  },
  {
    id: "rewards",
    label: "Rewards",
    topic: "Referrals & rewards",
    title: "Share opportunities.",
    description:
      "Invite friends to Neto Group and follow your referral activity. See eligible rewards and review your history in the app.",
    detail:
      "The rewards view separates estimated and transferable amounts so you can see the status of each.",
    image: "/images/products/app-rewards.webp",
    alt: "Official Neto Group earnings and rewards product showcase",
    color: "#bd9aff",
    link: "earnings-rewards/",
    action: "How rewards work",
  },
  {
    id: "profile",
    label: "Profile",
    topic: "Personal dashboard",
    title: "Everything in its place.",
    description:
      "Update your personal details, review payment history and keep track of the services you use.",
    detail:
      "Your profile brings account settings, rewards and offers together. Check notifications for updates on applications and bookings.",
    image: "/images/products/app-profile.webp",
    alt: "Neto Group profile with account settings, rewards and payment history",
    color: "#e0ef7a",
    link: "about-us/",
    action: "About the platform",
  },
];

export const serviceGroups = [
  {
    title: "Education",
    links: [
      ["Study abroad", "services/study-abroad/"],
      ["Test preparation", "faqs/"],
    ],
  },
  {
    title: "Travel",
    links: [
      ["Flights", "services/flight-booking/"],
      ["Hotels", "services/hotel-booking/"],
      ["Tours", "services/travel-tour/"],
    ],
  },
  { title: "Visas", links: [["Visa assistance", "services/visa-services/"]] },
  {
    title: "Community",
    links: [
      ["Invite friends", "services/referral-program/"],
      ["Rewards", "earnings-rewards/"],
    ],
  },
];
