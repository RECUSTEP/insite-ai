"use client";

import dynamic from "next/dynamic";
import type { TabPanelProps } from "./tab-panel";

export type { TabPanelProps } from "./tab-panel";

export const TabPanel = dynamic<TabPanelProps>(
  () => import("./tab-panel").then((module) => module.TabPanel),
  { ssr: false },
);
