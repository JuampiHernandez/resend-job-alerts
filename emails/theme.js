// Design tokens adapted from the react-email "Studio" demo theme:
// https://github.com/resend/react-email/tree/canary/apps/demo/emails/05-Studio
import { pixelBasedPreset } from "react-email";

const colors = {
  "bg-2": "#FFFFFF",
  "bg-3": "#F6F6F6",
  "bg-4": "#F0F0F0",
  fg: "#332C2C",
  "fg-2": "#726A6A",
  "fg-3": "#A2A9AA",
  stroke: "#F0F0F0",
  "button-border": "#E8E9E9",
};

// Type scale: `text-<step>` sets size, line height, letter spacing and weight.
const fontScale = {
  11: ["11px", { lineHeight: "1.5", letterSpacing: "-0.11px" }],
  13: ["13px", { lineHeight: "1.5", letterSpacing: "-0.13px" }],
  14: ["14px", { lineHeight: "1.6", letterSpacing: "-0.042px", fontWeight: "450" }],
  15: ["15px", { lineHeight: "1.6", letterSpacing: "-0.042px", fontWeight: "500" }],
  16: ["16px", { lineHeight: "1.5", letterSpacing: "-0.16px" }],
  22: ["22px", { lineHeight: "1.4", letterSpacing: "-0.176px", fontWeight: "500" }],
  40: ["40px", { lineHeight: "1.2", letterSpacing: "-0.8px", fontWeight: "700" }],
};

export const theme = {
  presets: [pixelBasedPreset],
  theme: {
    extend: {
      colors,
      fontSize: fontScale,
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
        geist: ["Geist", "Inter", "Arial", "sans-serif"],
      },
    },
  },
};
