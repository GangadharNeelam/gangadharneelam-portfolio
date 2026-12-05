/**
 * SERVER-SIDE PRIVATE VAULT PROFILES & PROTECTED MEDIA REGISTRY
 * ---------------------------------------------------------------------------
 * Extensible registry for Chosen Family Private Vault (/chosen-family/vault).
 * Private photos are stored outside `public/` in `private/chosen-family/`
 * and streamed only through `/api/chosen-family/media/[id]` after session check.
 *
 * Customize passcodes anytime via environment variables:
 *   CHOSEN_FAMILY_VARMA_PASSCODE=...
 *   CHOSEN_FAMILY_GAYATHRI_PASSCODE=...
 *   CHOSEN_FAMILY_AUTH_SECRET=...
 */

export const PRIVATE_MEDIA_REGISTRY = {
  "gayathri-festive": {
    fileName: "gayathri-festive.jpg",
    contentType: "image/jpeg",
    allowedUsers: ["gayathri"],
  },
  "gayathri-candid": {
    fileName: "gayathri-candid.jpg",
    contentType: "image/jpeg",
    allowedUsers: ["gayathri"],
  },
};

const VAULT_PROFILES = {
  varma: {
    id: "varma",
    displayName: "Varma",
    greeting: "Welcome back, Varma",
    roleBadge: "Our Private Keepsake",
    featuredPhoto: {
      src: "/chosen-family/varma-overlook-portrait.jpg",
      alt: "Varma leaning by the cliff railing overlooking the waterfall",
      objectPosition: "center 20%",
    },
    bondHeading: "Our Bond & Gratitude",
    bondIntro:
      "This space preserves the memories we have built together — the long journeys, the quiet pauses by open water, and the steady brotherhood that never needs many words.",
    gratitudeQuote:
      "Thank you for always showing up with honesty, calm strength, and the kind of loyalty that turns ordinary trips into lifelong stories. Having you in my corner is something I will always be grateful for.",
    bondPillars: [
      {
        num: "01",
        title: "Always in Each Other's Corner",
        text: "Steady support through every high and low, without hesitation or formality.",
      },
      {
        num: "02",
        title: "Shared Horizons",
        text: "From cliffside overlooks to misty waterfalls — the best views are always better together.",
      },
      {
        num: "03",
        title: "Chosen Brotherhood",
        text: "The rare comfort of a friendship that feels like family, no matter how much time passes.",
      },
    ],
    photos: [
      {
        id: "v-overlook",
        src: "/chosen-family/varma-overlook-portrait.jpg",
        alt: "Varma leaning at the waterfall overlook",
        category: "Overlook",
        caption: "Above the falls — calm skies and good company",
        description:
          "Standing at the railing with the roar of the waterfall behind us — an unhurried pause in the sun that captures the easy spirit of our travels together.",
        orientation: "portrait",
        objectPosition: "center 20%",
      },
      {
        id: "v-seated",
        src: "/chosen-family/varma-waterfall-seated.jpg",
        alt: "Varma seated on rocks in front of a wide waterfall",
        category: "Waterfalls",
        caption: "By the water — taking a breather on the rocks",
        description:
          "Mist drifting across the water while we sat along the boulders taking everything in. Moments like this remind you how simple happiness really is.",
        orientation: "portrait",
        objectPosition: "center 25%",
      },
      {
        id: "v-cliff",
        src: "/chosen-family/varma-cliff-waterfall.jpg",
        alt: "Sitting on the red rock cliff overlooking a tall waterfall and emerald pool",
        category: "Horizons",
        caption: "From the cliffside — emerald water below",
        description:
          "Looking out over the sandstone ridge toward the plunge pool below — quiet, grounded, and grateful for the freedom of the open day.",
        orientation: "portrait",
        objectPosition: "center 35%",
      },
      {
        id: "v-hoodie",
        src: "/chosen-family/waterfall-red-hoodie.jpg",
        alt: "Standing along the rocky bank facing the cascading waterfall",
        category: "Escapes",
        caption: "Wide water, clear skies, and open air",
        description:
          "Facing the full sweep of the falls from the shoreline — one of those frames that brings back the sound of rushing water the instant you look at it.",
        orientation: "portrait",
        objectPosition: "center 25%",
      },
      {
        id: "v-trio",
        src: "/chosen-family/trio-together.jpg",
        alt: "Warm group photograph together",
        category: "Together",
        caption: "All of us together — a frame worth keeping forever",
        description:
          "Close together and smiling — a simple, genuine snapshot of chosen family that holds more warmth than words can ever say.",
        orientation: "landscape",
        objectPosition: "center 30%",
      },
    ],
  },
  gayathri: {
    id: "gayathri",
    displayName: "Gayathri",
    greeting: "Welcome back, Gayathri",
    roleBadge: "Our Private Keepsake",
    featuredPhoto: {
      src: "/api/chosen-family/media/gayathri-festive",
      alt: "Gayathri in a royal blue and teal silk saree smiling beside a festive puja",
      objectPosition: "center 18%",
    },
    bondHeading: "Our Bond & Gratitude",
    bondIntro:
      "This private space holds the memories we share — from glowing festive moments to easy, everyday afternoons where simply being around one another is enough.",
    gratitudeQuote:
      "Thank you for your warmth, your laughter, and the genuine care you bring into every single day. Some people make life feel brighter just by being themselves — and I am endlessly grateful our paths stay intertwined.",
    bondPillars: [
      {
        num: "01",
        title: "Everyday Warmth",
        text: "Turning quiet, ordinary afternoons and mid-call smiles into moments worth keeping.",
      },
      {
        num: "02",
        title: "Grace & Celebration",
        text: "Bringing light, tradition, and heartfelt joy into every celebration we share.",
      },
      {
        num: "03",
        title: "Chosen Family Forever",
        text: "A bond built on trust, understanding, and the comfort of always feeling at home.",
      },
    ],
    photos: [
      {
        id: "g-festive",
        src: "/api/chosen-family/media/gayathri-festive",
        alt: "Gayathri smiling warmly during a home festival puja",
        category: "Celebrations",
        caption: "Festive warmth — silk, lamps, and a timeless smile",
        description:
          "Soft lamp glow, flowers, silk, and the kind of peaceful, radiant smile that captures the true beauty of festive mornings at home.",
        orientation: "portrait",
        objectPosition: "center 18%",
      },
      {
        id: "g-candid",
        src: "/api/chosen-family/media/gayathri-candid",
        alt: "Candid everyday selfie with Gayathri on a phone call",
        category: "Everyday",
        caption: "Candid moments — mid-call smiles and easy afternoons",
        description:
          "Nothing staged, nothing polished — just a genuine everyday moment caught mid-conversation, proving the best memories are often the most ordinary ones.",
        orientation: "landscape",
        objectPosition: "center 25%",
      },
      {
        id: "g-trio",
        src: "/chosen-family/trio-together.jpg",
        alt: "Warm group photograph together",
        category: "Together",
        caption: "Together — the memories that stay closest to the heart",
        description:
          "All of us together in one frame — warm smiles, effortless closeness, and a quiet reminder of how lucky we are to have chosen family like this.",
        orientation: "landscape",
        objectPosition: "center 30%",
      },
    ],
  },
};

function getConfiguredPasscode(userId) {
  if (userId === "varma") {
    return process.env.CHOSEN_FAMILY_VARMA_PASSCODE || "varma2026";
  }
  if (userId === "gayathri") {
    return process.env.CHOSEN_FAMILY_GAYATHRI_PASSCODE || "gayathri2026";
  }
  return null;
}

export function authenticateVaultUser(rawUsername, rawPasscode) {
  const normalized = String(rawUsername || "").trim().toLowerCase();
  const passcode = String(rawPasscode || "").trim();
  const profile = VAULT_PROFILES[normalized];
  if (!profile) return null;

  const expected = getConfiguredPasscode(normalized);
  if (!expected || passcode !== expected) return null;

  return profile;
}

export function getVaultProfileById(userId) {
  const normalized = String(userId || "").trim().toLowerCase();
  return VAULT_PROFILES[normalized] || null;
}
