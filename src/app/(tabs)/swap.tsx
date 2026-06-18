import { ScreenInfo } from "@/components/screen-info";

export default function SwapScreen() {
  return (
    <ScreenInfo
      title="Swap — two distinct icons"
      description="The tab should swap between two completely different icons based on selection (iOS: moon.fill ↔ sun.max.fill, Android: weather-night ↔ weather-sunny)."
    />
  );
}
