export type UeosShotKey =
  | "launcher"
  | "supply-chain-budget"
  | "asset-map"
  | "roster"
  | "invoice"
  | "financial-ledger"
  | "hr-dashboard"

export interface UeosShot {
  key: UeosShotKey
  src: string
  alt: string
  label: string
  width: number
  height: number
  available: boolean
}

export const UEOS_SHOTS: Record<UeosShotKey, UeosShot> = {
  launcher: {
    key: "launcher",
    src: "/images/ueos/launcher.png",
    alt: "UEOS module launcher",
    label: "UEOS module launcher",
    width: 1320,
    height: 215,
    available: true,
  },
  "supply-chain-budget": {
    key: "supply-chain-budget",
    src: "/images/ueos/supply-chain-budget.png",
    alt: "UEOS supply chain budget dashboard",
    label: "Supply Chain",
    width: 1474,
    height: 335,
    available: true,
  },
  "asset-map": {
    key: "asset-map",
    src: "/images/ueos/asset-map.png",
    alt: "UEOS asset map",
    label: "Asset",
    width: 1404,
    height: 547,
    available: true,
  },
  roster: {
    key: "roster",
    src: "/images/ueos/roster.png",
    alt: "UEOS manpower roster",
    label: "Manpower",
    width: 1276,
    height: 517,
    available: true,
  },
  invoice: {
    key: "invoice",
    src: "/images/ueos/invoice.png",
    alt: "UEOS invoicing screen",
    label: "Invoicing",
    width: 1071,
    height: 325,
    available: true,
  },
  "financial-ledger": {
    key: "financial-ledger",
    src: "/images/ueos/financial-ledger.png",
    alt: "UEOS financial ledger",
    label: "Financial",
    width: 1494,
    height: 304,
    available: true,
  },
  "hr-dashboard": {
    key: "hr-dashboard",
    src: "/images/ueos/hr-dashboard.png",
    alt: "UEOS HR dashboard",
    label: "HR Management",
    width: 1810,
    height: 525,
    available: true,
  },
}
