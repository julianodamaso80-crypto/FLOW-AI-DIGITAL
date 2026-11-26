import { loadFont as loadSerif } from "@remotion/google-fonts/NotoSerif";
import { loadFont as loadSans } from "@remotion/google-fonts/NotoSans";

export const { fontFamily: serif } = loadSerif("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

export const { fontFamily: sans } = loadSans("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});
