const email = "contactoutpickz@gmail.com";


const whatsappNumber = "9895411720";

// Pre-filled WhatsApp message
const whatsappMessage =
  "Hi Outpickz, I am interested in starting dropshipping. Please share more details.";

export const siteConfig = {
  email,

  whatsappNumber,

  startUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage,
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
