/**
 * Contenu spécifique à la page d'accueil
 * Source de vérité : docs/01-infos-centre.md, docs/03-contenu-detaille.md (§1)
 * et docs/04-maquettes-pages.md (§ Accueil) pour les titres, boutons et libellés.
 */

export const homeContent = {
  hero: {
    title: "الحجامة والعلاجات الطبيعية بخبرة ونظافة وراحة وأمان",
    subtitle: "علاجات طبيعية تجمع بين الأصالة والمعاصرة — أوريكة، بوميا",
    primaryCta: "احجز موعدك",
    whatsappCta: "تواصل عبر واتساب",
    photo: "/images/salles/room-1.jpg",
    badges: [
      { text: "10 سنوات خبرة" },
      { text: "أدوات تُستعمل مرة واحدة" },
      { text: "+30 تقييم 5★ على Google" },
      { text: "معالِجة خاصة بالنساء" },
    ],
  },

  firstVisit: {
    title: "زيارتك الأولى خطوة بخطوة",
    photo: "/images/salles/room-1.jpg",
    steps: [
      {
        num: "1",
        title: "الاستقبال",
        desc: "تصل إلى المركز في بوميا، جنب كاش بلوس. الرجال يمكنهم القدوم مباشرة، والنساء بموعد مسبق مع معالِجة.",
      },
      {
        num: "2",
        title: "الحديث والتشخيص (حوالي 10 دقائق)",
        desc: "نسألك عن حالتك الصحية وأدويتك وسبب زيارتك، ونقيس ضغط الدم والحرارة.",
      },
      {
        num: "3",
        title: "التأكد من الموانع",
        desc: "إذا كانت لديك حالة تمنع الحجامة (أمراض القلب، فقر الدم الحاد، أدوية السيولة، الحمل…) نخبرك بصراحة ولا نقوم بالجلسة.",
      },
      {
        num: "4",
        title: "أدوات جديدة لك وحدك",
        desc: "كؤوس ومشارط تُستعمل مرة واحدة لك وحدك، تُفتح أمام الزبون مع ارتداء قفازات جديدة لكل جلسة.",
      },
      {
        num: "5",
        title: "الجلسة (حوالي 30 دقيقة)",
        desc: "اختيار النقاط المناسبة لحالتك، تشريط خفيف وسطحي.",
      },
      {
        num: "6",
        title: "بعد الجلسة",
        desc: "نقدّم لك ورقة نصائح واضحة لما بعد الحجامة، مع متابعة وإمكانية التواصل معنا عبر واتساب متى كان لديك أي سؤال.",
      },
    ],
  },

  servicesList: {
    title: "الخدمات",
    /** Pastille par service (docs/04 : قدوم مباشر / بموعد) */
    pills: { hijama: "قدوم مباشر", massage: "بموعد", ruqya: "بموعد" } as Record<string, string>,
  },

  offer: {
    title: "الحصة الشاملة",
    cta: "احجز الحصة الشاملة",
  },

  hygiene: {
    title: "نظافتك أولويتنا",
    photo: "/images/outils/tool-1.jpg",
    points: [
      "أدوات تُستعمل مرة واحدة وتُتلف بعد كل زبون، وتُفتح أمام الزبون.",
      "تعقيم الغرف والأسرّة بعد كل زبون.",
      "أغطية أسرّة ورقية تُغيّر لكل زبون.",
      "قفازات جديدة لكل جلسة.",
    ],
  },

  owner: {
    photo: "/images/therapeute/abou-ouaiss.jpg",
    yearsLabel: "سنوات خبرة",
    sinceLine: "في أوريكة منذ 2020",
    link: "تعرّف علينا",
  },

  stats: [
    { number: "10", label: "سنوات خبرة" },
    { number: "2020", label: "سنة الافتتاح" },
    { number: "+30", label: "تقييم 5★" },
    { number: "3", label: "زبناء كحد أقصى" },
  ],

  sunnah: {
    title: "أيام الحجامة المسنونة",
    loading: "…",
    cta: "احجز في يوم مسنون",
    hoursTitle: "أوقات العمل",
  },

  reviews: {
    rating: "5.0",
    countLine: "+30 تقييم على Google",
    sourceLabel: "تقييم على Google",
    cta: "شاهد كل التقييمات على Google",
    inviteTitle: "هل زرت مركزنا؟",
    inviteText: "يسعدنا أن تشارك تجربتك وتترك تقييمك على Google Maps.",
    inviteCta: "اترك تقييمك على Google",
  },

  ourikaSection: {
    title: "من قلب أوريكة",
    desc: "مركز أبو أويس في بوميا، أوريكة — جنب كاش بلوس في مفترق الطرق",
    buttonText: "الاتجاهات على Google Maps",
  },

  faq: {
    title: "الأسئلة الشائعة",
    allLink: "كل الأسئلة",
  },

  contact: {
    title: "اتصل بنا",
    addressLabel: "العنوان",
    phoneLabel: "الهاتف",
    whatsappLabel: "واتساب",
    callCta: "اتصل الآن",
    whatsappCta: "راسلنا على واتساب",
    showMap: "عرض الخريطة",
    openMaps: "افتح في Google Maps",
  },
} as const;
