import React from "react";
import { Font } from "react-email";

// Geist + Inter through <Font>, which Gmail keeps (it strips <style> @import).
const GEIST = { url: "https://fonts.gstatic.com/s/geist/v4/gyByhwUxId8gMEwcGFU.woff2", format: "woff2" };
const INTER = {
  400: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuOKfMZg.ttf",
  500: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuI6fMZg.ttf",
};

export function Fonts() {
  return (
    <>
      {[500, 700].map((weight) => (
        <Font
          key={`geist-${weight}`}
          fontFamily="Geist"
          fallbackFontFamily={["Arial", "sans-serif"]}
          webFont={GEIST}
          fontWeight={weight}
          fontStyle="normal"
        />
      ))}
      {Object.entries(INTER).map(([weight, url]) => (
        <Font
          key={`inter-${weight}`}
          fontFamily="Inter"
          fallbackFontFamily={["Arial", "sans-serif"]}
          webFont={{ url, format: "truetype" }}
          fontWeight={Number(weight)}
          fontStyle="normal"
        />
      ))}
    </>
  );
}
