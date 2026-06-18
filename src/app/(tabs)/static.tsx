import { ScreenInfo } from "@/components/screen-info";

export default function StaticScreen() {
  return (
    <ScreenInfo
      title="Static — no change"
      description="The tab uses the same icon for both states, so it should look identical whether selected or not (iOS: gearshape, Android: cog)."
    />
  );
}
