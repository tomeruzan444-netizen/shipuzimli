/**
 * ============================================================
 *  הקובץ המרכזי של "שיפוצים לי"
 * ============================================================
 *  כאן מנוהל הכול ממקום אחד:
 *  - פרטי העסק (שם, טלפון, דוא"ל)
 *  - רשימת כל עמודי השירות והקבוצות שלהם (לסיידבר, לתפריט, לפוטר)
 *  - אזורי שירות (בשלב זה ריק - מוסיפים כאן והם משתבצים אוטומטית)
 *
 *  הוספת עמוד שירות חדש:
 *  1. צור קובץ MDX חדש ב-content/services/<slug>.mdx (לפי התבנית)
 *  2. הוסף את ה-slug שלו לקבוצה המתאימה ב-serviceGroups למטה
 *  3. הוסף קישורים אליו מעמודים קיימים רלוונטיים (בתוך גוף ה-MDX שלהם)
 * ============================================================
 */

export const site = {
  name: "שיפוצים לי",
  tagline: "כל השיפוצים במקום אחד - קל, מהיר ומשתלם",
  url: "https://shiputzimli.co.il",
  phone: "052-4022711",
  phoneIntl: "+972524022711",
  email: "shiputzli@gmail.com",
  // כתובת הלידים. משמשת לגיבוי mailto; היעד בפועל של השליחה נקבע בחשבון Web3Forms של המפתח למטה
  leadEmail: "ben3n4456@gmail.com",
  // מפתח Web3Forms (ציבורי בהגדרה, בטוח בקוד). שני הטפסים (LeadForm ו-ContactForm) שולחים דרכו
  web3formsKey: "8020ca71-22fc-427b-939d-7c571ea1c4fb",
  founder: "שלומי השיפוצניק",
  founderYears: 20,
  facebook: "https://www.facebook.com/shiputzimli/",
  description:
    "שיפוצים לי - הפלטפורמה שמנגישה את כל סוגי השיפוצים: קבלני שיפוצים בכל הארץ, מידע מקיף ומחירים מעודכנים לכל שירות, וקביעת פגישות עם בעלי מקצוע.",
} as const;

/** קבוצת שירותים בסיידבר / בפוטר. הסדר כאן קובע את סדר התצוגה. */
export interface ServiceGroup {
  title: string;
  slugs: string[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    title: "שיפוצי דירות ובתים",
    slugs: [
      "apartment-renovation",
      "home-renovation",
      "private-house-renovation",
      "general-renovations",
      "bedroom-renovation",
      "apartment-splitting",
      "security-door-installation",
      "door-repair",
      "door-repair-tel-aviv",
      "door-repair-ramat-gan",
      "door-repair-givatayim",
    ],
  },
  {
    title: "שיפוץ מסחרי",
    slugs: ["business-renovation", "store-renovation", "restaurant-renovation"],
  },
  {
    title: "חדרים רטובים",
    slugs: [
      "bathroom-renovation",
      "shower-renovation",
      "shower-enclosure-installation",
      "bathroom-refresh",
      "bathroom-waterproofing",
      "bathroom-tiling",
    ],
  },
  {
    title: "חללים מיוחדים",
    slugs: ["balcony-renovation", "attic-renovation", "basement-renovation"],
  },
  {
    title: "צבע וצביעה",
    slugs: ["apartment-painting", "house-painting"],
  },
  {
    title: "צביעת דירה לפי עיר",
    slugs: [
      "apartment-painting-center",
      "apartment-painting-tel-aviv",
      "apartment-painting-ramat-gan",
      "apartment-painting-givat-shmuel",
      "apartment-painting-givatayim",
      "apartment-painting-holon",
      "apartment-painting-bat-yam",
      "apartment-painting-petah-tikva",
      "apartment-painting-rosh-haayin",
      "apartment-painting-kiryat-ono",
      "apartment-painting-or-yehuda",
      "apartment-painting-rishon-lezion",
      "apartment-painting-herzliya",
      "apartment-painting-hod-hasharon",
      "apartment-painting-ramat-hasharon",
      "apartment-painting-kfar-saba",
      "apartment-painting-raanana",
      "apartment-painting-netanya",
      "apartment-painting-hadera",
      "apartment-painting-jerusalem",
      "apartment-painting-rehovot",
      "apartment-painting-yavne",
      "apartment-painting-modiin",
      "apartment-painting-lod",
      "apartment-painting-haifa",
      "apartment-painting-ashdod",
      "apartment-painting-ashkelon",
      "apartment-painting-beer-sheva",
    ],
  },
  {
    title: "עבודות גבס",
    slugs: [
      "drywall-works",
      "drywall-ceiling",
      "drywall-partitions",
      "drywall-repair",
      "drywall-room-construction",
    ],
  },
  {
    title: "תיקוני קירות",
    slugs: [
      "wall-repairs",
      "wall-cracks",
      "wall-straightening",
      "wall-hole-repair",
      "plaster-repairs",
      "wall-demolition",
      "wall-raising",
    ],
  },
  {
    title: "ריצוף וחיפוי",
    slugs: ["tiling-works", "wall-cladding", "interior-wall-cladding"],
  },
  {
    title: "איטום ובנייה",
    slugs: ["roof-waterproofing", "mamad-construction", "building-contractor"],
  },
  {
    title: "חוץ וגינה",
    slugs: ["outdoor-renovation", "garden-renovation", "pergola-installation", "pool-construction"],
  },
  {
    title: "בעלי מקצוע",
    slugs: [
      "professionals",
      "painting-contractor",
      "professional-painter",
      "parquet-installer",
      "plumbing-contractor",
    ],
  },
  {
    title: "מחירונים",
    slugs: [
      "renovation-price-list",
      "renovation-calculator",
      "plumbing-price-list",
      "painting-price-list",
      "tiling-price-list",
      "construction-price-list",
      "light-construction-price-list",
      "concrete-price-list",
      "electrician-price-list",
      "marble-price-list",
      "home-inspection-price-list",
      "roof-waterproofing-price-list",
    ],
  },
  {
    title: "קבלן שיפוצים לפי עיר",
    slugs: [
      "renovation-contractors",
      "renovation-contractor-center",
      "renovation-contractor-north",
      "renovation-contractor-south",
      "renovation-contractor-tel-aviv",
      "renovation-contractor-petah-tikva",
      "renovation-contractor-jerusalem",
      "renovation-contractor-beit-shemesh",
      "renovation-contractor-haifa",
      "renovation-contractor-kiryat-motzkin",
      "renovation-contractor-rishon-lezion",
      "renovation-contractor-ashdod",
      "renovation-contractor-netanya",
      "renovation-contractor-beer-sheva",
      "renovation-contractor-ramat-gan",
      "renovation-contractor-bnei-brak",
      "renovation-contractor-holon",
      "renovation-contractor-bat-yam",
      "renovation-contractor-herzliya",
      "renovation-contractor-hod-hasharon",
      "renovation-contractor-kfar-saba",
      "renovation-contractor-raanana",
      "renovation-contractor-rehovot",
      "renovation-contractor-hadera",
      "renovation-contractor-ashkelon",
      "renovation-contractor-beer-yaakov",
    ],
  },
];

/**
 * אזורי שירות - בשלב זה ריק.
 * כשמוסיפים אזור: יוצרים עמוד MDX ב-content/areas/<slug>.mdx,
 * ומוסיפים אותו כאן לקבוצה. הסיידבר של כל שירות יציג אוטומטית את
 * האזורים המשויכים אליו דרך שדה areas ב-frontmatter של העמוד.
 */
export const serviceAreas: ServiceGroup[] = [];

/** עמודי ליבה - לתפריט העליון ולפוטר */
export const corePages = [
  { slug: "", title: "דף הבית" },
  { slug: "about", title: "אודות" },
  { slug: "contact", title: "יצירת קשר" },
] as const;

export const legalPages = [
  { slug: "accessibility-statement", title: "הצהרת נגישות" },
  { slug: "privacy-policy", title: "מדיניות פרטיות" },
] as const;

/** כל ה-slugs של עמודי השירות, לפי סדר הקבוצות */
export const allServiceSlugs: string[] = serviceGroups.flatMap((g) => g.slugs);

/* ============================================================
 *  ניווט: הדר, פוטר ועמוד אזורי שירות
 *  serviceGroups למעלה ממשיך להזין את דף הבית, הסיידבר ומפת האתר.
 *  ההדר והפוטר מוגדרים כאן בנפרד ורזים בכוונה.
 * ============================================================ */

export interface NavLink {
  href: string;
  label: string;
}
export interface NavColumn {
  title: string;
  links: NavLink[];
}

/** תפריט "שירותים" בהדר: השירותים המרכזיים בלבד, מקובצים */
export const servicesMenu: NavColumn[] = [
  {
    title: "שיפוץ דירה ובית",
    links: [
      { href: "/apartment-renovation", label: "שיפוץ דירה" },
      { href: "/home-renovation", label: "שיפוץ בית" },
      { href: "/private-house-renovation", label: "שיפוץ בית פרטי" },
      { href: "/general-renovations", label: "שיפוצים כלליים" },
    ],
  },
  {
    title: "חדרים וחללים",
    links: [
      { href: "/kitchen-renovation", label: "שיפוץ מטבח" },
      { href: "/bathroom-renovation", label: "שיפוץ אמבטיה" },
      { href: "/shower-renovation", label: "שיפוץ מקלחת" },
      { href: "/balcony-renovation", label: "שיפוץ מרפסת" },
    ],
  },
  {
    title: "עבודות לפי תחום",
    links: [
      { href: "/apartment-painting", label: "צביעת דירה" },
      { href: "/drywall-works", label: "עבודות גבס" },
      { href: "/tiling-works", label: "עבודות ריצוף" },
      { href: "/roof-waterproofing", label: "איטום גגות" },
      { href: "/wall-repairs", label: "תיקוני קירות" },
      { href: "/door-repair", label: "תיקון דלתות" },
    ],
  },
  {
    title: "עוד",
    links: [
      { href: "/business-renovation", label: "שיפוץ עסק" },
      { href: "/outdoor-renovation", label: "חוץ וגינה" },
      { href: "/professionals", label: "בעלי מקצוע" },
      { href: "/site-map", label: "כל השירותים" },
    ],
  },
];

/** תפריט "מחירונים" בהדר */
export const pricesMenu: NavLink[] = [
  { href: "/renovation-price-list", label: "מחירון שיפוצים (כל המחירים)" },
  { href: "/painting-price-list", label: "מחירון עבודות צבע" },
  { href: "/tiling-price-list", label: "מחירון ריצוף" },
  { href: "/plumbing-price-list", label: "מחירון אינסטלציה" },
  { href: "/electrician-price-list", label: "מחירון חשמלאי" },
  { href: "/construction-price-list", label: "מחירון בנייה" },
  { href: "/light-construction-price-list", label: "מחירון בניה קלה" },
  { href: "/roof-waterproofing-price-list", label: "מחירון איטום גגות" },
  { href: "/marble-price-list", label: "מחירון שיש" },
  { href: "/concrete-price-list", label: "מחירון בטון" },
  { href: "/home-inspection-price-list", label: "מחירון בדק בית" },
];

/** פריטים ישירים בהדר (אחרי "שירותים" ו"מחירונים") */
export const headerLinks: NavLink[] = [
  { href: "/renovation-calculator", label: "מחשבון שיפוצים" },
  { href: "/service-areas", label: "אזורי שירות" },
  { href: "/#projects", label: "פרויקטים" },
  { href: "/about", label: "אודות" },
];

/** פוטר: 4 עמודות, עד 25 קישורים בסך הכול (כולל טלפון ומייל) */
export const footerColumns: NavColumn[] = [
  {
    title: "שירותים מובילים",
    links: [
      { href: "/apartment-renovation", label: "שיפוץ דירה" },
      { href: "/bathroom-renovation", label: "שיפוץ אמבטיה" },
      { href: "/kitchen-renovation", label: "שיפוץ מטבח" },
      { href: "/apartment-painting", label: "צביעת דירה" },
      { href: "/drywall-works", label: "עבודות גבס" },
      { href: "/roof-waterproofing", label: "איטום גגות" },
    ],
  },
  {
    title: "מחירונים",
    links: [
      { href: "/renovation-price-list", label: "מחירון שיפוצים" },
      { href: "/painting-price-list", label: "מחירון עבודות צבע" },
      { href: "/tiling-price-list", label: "מחירון ריצוף" },
      { href: "/plumbing-price-list", label: "מחירון אינסטלציה" },
      { href: "/renovation-calculator", label: "מחשבון שיפוצים" },
    ],
  },
  {
    title: "אזורים מרכזיים",
    links: [
      { href: "/renovation-contractor-tel-aviv", label: "קבלן שיפוצים בתל אביב" },
      { href: "/renovation-contractor-jerusalem", label: "קבלן שיפוצים בירושלים" },
      { href: "/renovation-contractor-haifa", label: "קבלן שיפוצים בחיפה" },
      { href: "/renovation-contractor-rishon-lezion", label: "קבלן שיפוצים בראשון לציון" },
      { href: "/renovation-contractor-beer-sheva", label: "קבלן שיפוצים בבאר שבע" },
      { href: "/service-areas", label: "לכל הערים" },
    ],
  },
];

/** קישורי העסק בעמודה הרביעית בפוטר (טלפון ומייל מתווספים בקוד) */
export const footerBusinessLinks: NavLink[] = [
  { href: "/about", label: "אודות" },
  { href: "/contact", label: "יצירת קשר" },
  { href: "/accessibility-statement", label: "הצהרת נגישות" },
  { href: "/privacy-policy", label: "מדיניות פרטיות" },
  { href: "/site-map", label: "מפת אתר" },
];

/**
 * אזורים לעמוד /service-areas. כל עיר מופיעה פעם אחת.
 * השירותים לכל עיר נגזרים אוטומטית מהעמודים הקיימים:
 * renovation-contractor-<city>, apartment-painting-<city>, door-repair-<city>.
 * עיר חדשה: מוסיפים את הקוד שלה לאזור המתאים כאן.
 */
export const serviceRegions: { title: string; regionSlugs: string[]; cities: string[] }[] = [
  {
    title: "תל אביב וגוש דן",
    regionSlugs: ["renovation-contractor-center", "apartment-painting-center"],
    cities: [
      "tel-aviv", "ramat-gan", "givatayim", "bnei-brak", "holon", "bat-yam",
      "petah-tikva", "kiryat-ono", "or-yehuda", "givat-shmuel", "rosh-haayin",
    ],
  },
  {
    title: "השרון",
    regionSlugs: [],
    cities: ["herzliya", "ramat-hasharon", "raanana", "kfar-saba", "hod-hasharon", "netanya", "hadera"],
  },
  {
    title: "השפלה ומודיעין",
    regionSlugs: [],
    cities: ["rishon-lezion", "rehovot", "nes-ziona", "yavne", "beer-yaakov", "lod", "ramla", "modiin"],
  },
  {
    title: "ירושלים והסביבה",
    regionSlugs: [],
    cities: ["jerusalem", "beit-shemesh"],
  },
  {
    title: "הצפון",
    regionSlugs: ["renovation-contractor-north"],
    cities: ["haifa", "kiryat-motzkin", "akko", "nahariya", "tiberias", "safed", "karmiel", "afula"],
  },
  {
    title: "הדרום",
    regionSlugs: ["renovation-contractor-south"],
    cities: ["ashdod", "ashkelon", "beer-sheva", "eilat", "arad"],
  },
];

/** שירותים שיש להם עמודי עיר, לפי סדר התצוגה בעמוד אזורי השירות */
export const cityServices = [
  { prefix: "renovation-contractor-", label: "קבלן שיפוצים", hub: "/renovation-contractors" },
  { prefix: "apartment-painting-", label: "צביעת דירה", hub: "/apartment-painting" },
  { prefix: "door-repair-", label: "תיקון דלתות", hub: "/door-repair" },
] as const;

/** וואטסאפ בסרגל התחתון במובייל. ריק = הכפתור לא מוצג (ממתין לאישור שהמספר פעיל בוואטסאפ) */
export const whatsappNumber = "" as string;
