import { ScreenInfo } from "@/components/screen-info";

export default function HomeScreen() {
  return (
    <ScreenInfo
      title="Home — fill toggle"
      description="The tab icon should switch between filled and outline when selected (iOS: house.fill ↔ house, Android: home ↔ home-outline)."
    />
  );
}
