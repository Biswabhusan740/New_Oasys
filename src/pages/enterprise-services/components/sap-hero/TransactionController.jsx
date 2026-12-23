import { useEffect } from "react";

/**
 * Illustrative 6-step SAP Enterprise Orchestration workflow cycle.
 * Drives subtle pathway highlight indices without causing per-frame React re-renders.
 */
export const TRANSACTION_SEQUENCE = [
  {
    step: 0,
    label: "Procurement request initiated",
    activeRoutes: ["hq-hub", "hub-wh"],
  },
  {
    step: 1,
    label: "Warehouse allocation confirmed",
    activeRoutes: ["hub-wh", "wh-hq"],
  },
  {
    step: 2,
    label: "Inventory availability checked",
    activeRoutes: ["wh-mfg", "mfg-hub"],
  },
  {
    step: 3,
    label: "Production order released",
    activeRoutes: ["mfg-hub", "hub-mfg"],
  },
  {
    step: 4,
    label: "Finance & ledger synchronized",
    activeRoutes: ["mfg-hq", "hq-hub"],
  },
  {
    step: 5,
    label: "All enterprise processes aligned",
    activeRoutes: [],
  },
];

export default function TransactionController({
  enabled,
  isPlaying,
  onStepChange,
}) {
  useEffect(() => {
    if (!enabled || !isPlaying) return undefined;

    let current = 0;
    const timer = window.setInterval(() => {
      current = (current + 1) % TRANSACTION_SEQUENCE.length;
      onStepChange(current);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [enabled, isPlaying, onStepChange]);

  return null;
}
