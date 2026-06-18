import { ScreenInfo } from "@/components/screen-info";

export default function BellScreen() {
  return (
    <ScreenInfo
      title="Bell — fill toggle"
      description="Another fill toggle: the icon should switch between filled and outline when selected (iOS: bell.fill ↔ bell, Android: bell ↔ bell-outline)."
    />
  );
}
