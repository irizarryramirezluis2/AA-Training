export const LOGO_URL =
  "https://media.base44.com/images/public/6a9100b52d46fa50fea553b4/cc532f063_Gemini_Generated_Image_ulgbb3ulgbb3ulgb.png";

// Names are display labels, never authentication credentials.
export const NAME_REGEX =
  /^[\p{L}][\p{L}'’-]*(?: [\p{L}][\p{L}'’-]*){0,3}$/u;

// No administrator password or MFA code belongs in frontend source.

export const SCENARIOS = [
  "Men Ministry Father-Son Breakfast, Flyer",
  "Women Ministry Annual Reflection Tea, Program",
  "Kids Society VBS, Bilingual Announcement",
  "Missions Society Global Outreach, Flyer",
  "Youth Society Friday Night Encounter, Announcement",
  "Church Homecoming Sunday, Bilingual Program",
];

export const LEVELS = [
  {
    id: 1,
    key: "level1",
    titleKey: "level1.title",
    descKey: "level1.desc",
    certFields: [
      { id: "level1_cert_url", labelKey: "level.cert_label" },
    ],
    resources: [
      {
        label: "Graphic Design Essentials",
        url: "https://www.canva.com/design-school/courses/graphic-design-essentials",
      },
      {
        label: "Canva Colors",
        url: "https://www.canva.com/colors/",
      },
      {
        label: "Design elements and principles",
        url: "https://www.canva.com/learn/design-elements-principles/",
      },
      {
        label: "Flux Academy Design Playlist",
        url: "https://www.youtube.com/watch?v=SnxFkHqN1RA&list=PLC_3PF-n6vQJ0yzsHrSlyWrDyHKL0HhbV",
      },
      {
        label: "Typography Basics",
        url: "https://www.canva.com/learn/typography/",
      },
      {
        label: "Google Fonts Guide",
        url: "https://fonts.google.com/knowledge",
      },
    ],
  },
  {
    id: 2,
    key: "level2",
    titleKey: "level2.title",
    descKey: "level2.desc",
    certFields: [
      { id: "level2_cert1_url", labelKey: "level2.cert1_label" },
      { id: "level2_cert2_url", labelKey: "level2.cert2_label" },
    ],
    resources: [
      {
        label: "Visual Suite Guide",
        url: "https://www.canva.com/design-school/courses/meet-the-visual-suite",
      },
      {
        label: "Canva Design Essential Guide",
        url: "https://www.canva.com/design-school/courses/canva-essentials",
      },
    ],
  },
  {
    id: 3,
    key: "level3",
    titleKey: "level3.title",
    descKey: "level3.desc",
    certFields: [
      { id: "level3_cert_url", labelKey: "level.cert_label" },
    ],
    resources: [
      {
        label: "Canva AI use",
        url: "https://www.canva.com/design-school/courses/work-smarter-with-ai",
      },
      {
        label: "AI Essentials",
        url: "https://www.canva.com/design-school/lessons/use-ai-to-learn-more-effectively",
      },
      {
        label: "Use of Google Gemini",
        url: "https://youtu.be/nlfqUdJX6cA?si=U7QeEtPIiMWpZYqQ",
      },
    ],
  },
];

// This flag must be assigned and protected by backend permissions.
// Never set it from a public registration form.
export function isSuperAdmin(member) {
  return member?.is_super_admin === true;
}

// This is a UI helper only. The backend must independently authorize
// every read, create, update, and delete operation.
export function getAdminLevel(member) {
  if (!member) return 0;

  if (isSuperAdmin(member)) return 4;

  const level = Number(member.admin_level || 0);

  if (!Number.isFinite(level)) return 0;

  // Level 4 is reserved for the backend-provisioned Super Admin flag.
  return Math.max(0, Math.min(3, Math.floor(level)));
}

export function can(action, member) {
  const level = getAdminLevel(member);

  switch (action) {
    case "review":
    case "announce":
      return level >= 1;

    case "reset":
    case "deleteProfile":
    case "revokeCert":
      return level >= 2;

    case "access":
      return level >= 3;

    case "roles":
      return isSuperAdmin(member);

    default:
      return false;
  }
}

export function isUnlocked(section, member) {
  if (!member) return false;

  if (getAdminLevel(member) >= 1) return true;

  switch (section) {
    case "dashboard":
    case "level1":
    case "achievements":
    case "qa":
    case "settings":
      return true;

    case "level2":
      return !!member.level1_complete;

    case "level3":
      return !!member.level2_complete;

    case "exercise":
      return !!member.level3_complete;

    default:
      return false;
  }
}

export function statusText(member, level, t) {
  if (!member) return t("level.status_not_submitted");

  const complete = !!member?.[`level${level}_complete`];

  const submitted =
    level === 2
      ? !!member?.level2_cert_submitted &&
        !!member?.level2_cert2_submitted
      : !!member?.[`level${level}_cert_submitted`];

  if (complete) return t("level.status_approved");
  if (submitted) return t("level.status_submitted");

  return t("level.status_not_submitted");
}