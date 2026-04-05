export interface Special {
  name: string;
  description: string;
  price: string;
}

export interface MenuData {
  businessName: string;
  tagline: string;
  specials: Special[];
  colorTheme: string;
}

export interface MenuResponse {
  slug: string;
  businessName: string;
  tagline: string;
  specials: Special[];
  colorTheme: string;
  createdAt: string;
}

export const COLOR_THEMES: Record<string, { name: string; primary: string; accent: string; bg: string; text: string }> = {
  coral: {
    name: "Coral Reef",
    primary: "#FF6B6B",
    accent: "#2EC4B6",
    bg: "#FFF5F5",
    text: "#1A1A2E",
  },
  teal: {
    name: "Ocean Teal",
    primary: "#2EC4B6",
    accent: "#FF6B6B",
    bg: "#F0FDFA",
    text: "#134E4A",
  },
  sunset: {
    name: "Sunset Gold",
    primary: "#F59E0B",
    accent: "#EC4899",
    bg: "#FFFBEB",
    text: "#78350F",
  },
  tropical: {
    name: "Tropical Green",
    primary: "#10B981",
    accent: "#F97316",
    bg: "#ECFDF5",
    text: "#064E3B",
  },
  midnight: {
    name: "Midnight Blue",
    primary: "#6366F1",
    accent: "#F472B6",
    bg: "#1E1B4B",
    text: "#E0E7FF",
  },
};
