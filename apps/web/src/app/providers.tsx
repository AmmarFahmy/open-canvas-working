"use client";

import { UserProvider } from "@/contexts/UserContext";
import { AssistantProvider } from "@/contexts/AssistantContext";
import { ThreadProvider } from "@/contexts/ThreadProvider";
import { GraphProvider } from "@/contexts/GraphContext";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <UserProvider>
      <AssistantProvider>
        <ThreadProvider>
          <GraphProvider>{children}</GraphProvider>
        </ThreadProvider>
      </AssistantProvider>
    </UserProvider>
  );
}
