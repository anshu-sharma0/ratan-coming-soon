export const businessData = {
  brand: {
    name: "Ratan Jewellers",
    uppercaseName: "Ratan Jewellers",
    tagline: "Fine jewellery",
    sinceYear: "1989",
  },
  seo: {
    title: "Ratan Jewellers | Fine jewellery",
    description:
      "Ratan Jewellers presents modern high jewellery experiences across collections, bridal, custom design, and concierge services.",
  },
  contact: {
    email: "ratanjewellers001@gmail.com",
    whatsappPhone: "+918147195223",
    phone: "+91 81471 95223",
    addressLines: [
      "Bazar Road",
      "Krishnarajanagara",
      "Karnataka 571602",
      "India",
    ],
    fullAddress: "Bazar Road, Krishnarajanagara, Karnataka 571602, India",
    hours: [
      "Mon - Sat: 10:00 AM - 7:00 PM",
      "Sunday: By Appointment Only",
    ],
    location: {
      lat: 12.437942552278697,
      lng: 76.3833708367574,
    },

    get mapEmbedUrl() {
      const { lat, lng } = this.location;
      return `https://maps.google.com/maps?q=${lat},${lng}&z=18&output=embed`;
    },
  },
  payment: {
    payeeName: "Ratan Jewellers",
    upiId: process.env.NEXT_PUBLIC_UPI_ID || "bhaveshkothari001-1@oksbi",
    qrImage: "/assets/upi-qr-placeholder.svg",
    notes: [
      "Pay the exact order total shown on this page.",
      "After payment, enter your UPI transaction ID or UTR exactly as shown in your banking app.",
      "Your order will stay pending until our team verifies the payment manually.",
    ],
  },

  social: {
    instagram: "https://www.instagram.com/ratan.jewels/",
    facebook: "https://www.facebook.com/share/18seXAuhmi",
    youtube: "https://www.youtube.com/@RatanJewellers-1989",
  },
  home: {
    testimonials: [
      {
        stars: 5,
        text: "The craftsmanship is truly exceptional – every detail of Lord Ganesh is beautifully carved, and the arrangement of the nine precious stones adds a vibrant and auspicious touch.",
        name: "Srinivasa Kulasekara Ramanujan",
        location: "Mysore, India",
      },
      {
        stars: 5,
        text: "Purchased a gold necklace from Ratan Jewellers, Mysore. It’s absolutely stunning, and I just loved it. The box it came in is very eye-catching and adds to the overall charm. I’ll definitely be placing more orders with them and highly recommend Ratan Jewellers.",
        name: "Lavanya B",
        location: "Karnataka, India",
      },
      {
        stars: 5,
        text: "I have purchased bangles from them . They are koght weight for the weight I bought, but design is so elegannt clean detailing . Verymuch satisfied with the work. Happy with the purchase.",
        name: "Jaya Sree",
        location: "Bangalore, India",
      },
    ],
  },
  about: {
    milestones: [
      {
        year: "1989",
        title: "First Studio Opened",
        description:
          "Kuber jewellery started as a family studio focused on handcrafted bridal pieces.",
      },
      {
        year: "2008",
        title: "Custom Design Program",
        description:
          "Private design consultations and custom heirloom restorations launched.",
      },
      {
        year: "2021",
        title: "Global Personal Support",
        description:
          "Personalized design services expanded for clients across the world.",
      },
    ],
    values: [
      {
        title: "Ethical Sourcing",
        description:
          "Conflict-free gemstones and responsible sourcing in every collection.",
      },
      {
        title: "Legacy Craft",
        description:
          "Hand-techniques passed through generations, refined with modern precision.",
      },
      {
        title: "Custom Design Process",
        description:
          "From concept to final polish, every detail is shaped around your story.",
      },
    ],
  },
} as const;
