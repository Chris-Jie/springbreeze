"use client";

import dynamic from "next/dynamic";

const SpringBreezeApp = dynamic(
  () => import("./SpringBreezeApp").then((m) => m.SpringBreezeApp),
  { ssr: false }
);

export function ClientHome() {
  return <SpringBreezeApp />;
}
