"use client";

import dynamic from "next/dynamic";

function LocationGlobeSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card/85 p-5 backdrop-blur-md">
      <div className="h-5 w-32 rounded bg-muted" />
      <div className="mx-auto aspect-square w-full max-w-[320px] rounded-full border border-border/60 bg-background/50" />
      <div className="h-8 w-full rounded bg-muted/60" />
    </div>
  );
}

const DynamicLocationGlobe = dynamic(
  () =>
    import("./LocationGlobe").then((mod) => ({ default: mod.LocationGlobe })),
  {
    ssr: false,
    loading: () => <LocationGlobeSkeleton />,
  }
);

// بنأجل تحميل الكرة الأرضية لحد ما تحتاجها عشان الصفحة تفتح صاروخ
export function LocationGlobeLazy() {
  return <DynamicLocationGlobe />;
}
