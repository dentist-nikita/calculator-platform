import { permanentRedirect } from "next/navigation";

export default function LegacyPercentageRoute() {
  permanentRedirect("/percent-calculator.html");
}
