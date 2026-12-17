/**
 * Informations générales du site et du centre
 * Source de vérité : docs/01-infos-centre.md et docs/03-contenu-detaille.md
 */
export const siteConfig = {
  name: "مركز أبو أويس للحجامة والطب البديل",
  shortName: "مركز أبو أويس",
  tagline: "الحجامة والعلاجات الطبيعية بخبرة ونظافة وراحة وأمان",
  intro: "يقدم علاجات طبيعية تجمع بين الأصالة والمعاصرة.",
  distinction:
    "الحجامة والعلاجات الأخرى وفق مراجع علمية، واستناداً للدراسات والأبحاث القديمة والحديثة.",
  openedDate: "01/03/2020",
  openedYear: 2020,

  location: {
    city: "أوريكة",
    neighborhood: "بوميا",
    address: "أوريكة، مفترق الطرق بوميا، جنب كاش بلوس",
    landmark: "جنب كاش بلوس في مفترق الطرق بوميا",
    mapsUrl: "https://maps.app.goo.gl/WeinkwD6Nzmowr3c6",
    fromMarrakech: "حوالي 25 إلى 30 دقيقة من مراكش عبر طريق أوريكة",
  },

  contact: {
    phoneDisplay: "0677306373",
    phoneIntl: "+212677306373",
    whatsappNumber: "212677306373",
    whatsappUrl: "https://wa.me/212677306373",
    email: "rhazasaid@gmail.com",
  },


  social: {
    facebook: "https://www.facebook.com/share/1AcyPHuvCg/",
    instagram: "https://www.instagram.com/abou_ouaiss_hijama",
    tiktok: "https://www.tiktok.com/@user7rupbr9z57",
  },

  hours: {
    general: "طيلة أيام الأسبوع، 9:00 – 19:00",
    timeRange: "09:00 – 19:00",
    days: "طيلة أيام الأسبوع",
    men: "في أي وقت بدون حجز مسبق",
    women: "بالمواعيد المسبقة (توجد معالِجة خاصة بالنساء)",
    table: [
      { audience: "طيلة أيام الأسبوع", detail: "9:00 – 19:00" },
      { audience: "الرجال", detail: "في أي وقت (قدوم مباشر أو حجز)" },
      { audience: "النساء", detail: "بالمواعيد مع معالِجة متخصصة" },
    ],
  },

  booking: {
    slotStart: "09:00",
    slotEnd: "19:00",
    slotMinutes: 30,
    maxSimultaneous: 3,
    whatsappGreeting: "السلام عليكم، أريد حجز لخدمة",
    reassurance: "سنتواصل معك على واتساب لتأكيد الموعد — لا دفع مسبق.",
  },

  owner: {
    name: "أبو أويس",
    title: "معالج بالحجامة والطب البديل",
    experienceYears: 10,
    story:
      "نعمل الحجامة والعلاجات الأخرى وفق مراجع علمية، واستناداً للدراسات والأبحاث القديمة والحديثة في الميدان.",
    formation:
      "حاصل على شهادة الكفاءة المهنية في الحجامة (EISTA، 2018)، ودبلوم تقني في الحجامة (أكاديمية ماهر، 2024–2025)، وشهادة التكوين في الكايروبراكتيك (الأكاديمية الحرة ميكا-فور، مراكش، نونبر 2025).",
  },

  femaleTherapist: {
    available: true,
    note: "توجد معالِجة خاصة بالنساء، واستقبال النساء بالمواعيد المسبقة احتراماً للخصوصية التامة.",
  },

  principles: [
    { title: "مكان هادئ", desc: "أجواء مريحة تبعث على الاسترخاء والسكينة أثناء العلاج." },
    { title: "نظافة المكان والأدوات", desc: "عناية فائقة بالنظافة والتعقيم الدوري لجميع الغرف والتجهيزات." },
    { title: "أدوات تُستعمل مرة واحدة", desc: "كؤوس ومشارط تُستعمل مرة واحدة لكل شخص وتُتلف فوراً." },
    { title: "احترام الخصوصية", desc: "غرف مستقلة ومعالِجة متخصصة ومكان مخصص لاستقبال النساء بمواعيد مسبقة." },
  ],

  reviews: {
    googleRating: 5.0,
    googleCount: "+30",
    url: "https://maps.app.goo.gl/WeinkwD6Nzmowr3c6",
    items: [
      {
        author: "Ayoub El farissi",
        text: "Excellent experience! A highly professional and skilled Hijama (cupping therapy) practitioner. He is very knowledgeable, attentive, and respectful, and he takes great care to ensure comfort, hygiene, and safety throughout the session. His professionalism and dedication truly stand out. Highly recommended to anyone looking for quality Hijama therapy and excellent service! Wishing him continued success!",
      },
      {
        author: "Agaygou Marwan",
        text: "Une expérience absolument merveilleuse ! J'ai bénéficié d'une séance de ventouses, d'un massage et d'un soin aux serviettes chaudes, et l'expérience a été plus qu'excellente. L'accueil était chaleureux, le service impeccable.",
      },
      {
        author: "Abdo Abdel",
        text: "Monsieur Said est un homme aimable, professionnel et respectueux. Franchement, j'ai visité plusieurs centres, mais celui-ci est de loin le meilleur pour moi. Je lui souhaite le meilleur.",
      },
      {
        author: "Zahid Mustapha",
        text: "Que Dieu le bénisse ! Monsieur Said est un homme bon, et l’expérience dans son centre est excellente. Le service est professionnel et les lieux sont impeccables. Pour quiconque souhaite bénéficier d’une thérapie par ventouses et prendre soin de sa santé, ce centre reste le meilleur choix.",
      },
      {
        author: "زائر عبر Google",
        text: "J'ai emmené mon père au centre de ventouses Abu Awais et, honnêtement, ce fut une excellente expérience, grâce à Dieu. Nous avons reçu un accueil chaleureux, d'excellents soins et mon père a été très bien pris en charge.",
      },
      {
        author: "Kamal Kamal",
        text: "Service excellent, bonne chance à vous !",
      },
    ] as readonly { author: string; text: string }[], // تقييمات حقيقية من Google Maps
  },

  disclaimer:
    "الحجامة والعلاجات الطبيعية علاجات تكميلية، ولا تعوّض متابعة الطبيب أو الأدوية الموصوفة.",
} as const;
