import { CanvasLoading } from "@/components/canvas";
import { Canvas } from "@/components/canvas";
import { Suspense } from "react";
import { Providers } from "./providers";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <Providers>
      <Suspense fallback={<CanvasLoading />}>
        <Canvas />
      </Suspense>
    </Providers>
  );
}

