const email = "contactoutpickz@gmail.com";

// Start Dropshipping continues to use the existing enquiry email.
export const siteConfig = {
  email,
  startUrl: `mailto:${email}?subject=${encodeURIComponent(
    "Outpickz Dropshipping enquiry",
  )}`,

  importantLinks: [
    {
      label: "About Us",
      href: "https://outpickz.com/about-us",
    },
  ],

  socials: [
    {
      label: "Instagram",
      icon: "instagram",
      href: "https://www.instagram.com/outpickz?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D",
    },
    {
      label: "Facebook",
      icon: "facebook",
      href: "https://www.facebook.com/outpickz/?rdid=mWgRvvfrVSsA0Jkm",
    },
  ],
};
