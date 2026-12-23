import { Database, Factory, Package, ShoppingCart } from "lucide-react";

const MODULES = [
  {
    id: "finance",
    label: "Finance",
    Icon: Database,
    detail: "Financial accounting, controlling & enterprise governance",
  },
  {
    id: "procurement",
    label: "Procurement",
    Icon: ShoppingCart,
    detail: "Sourcing, purchasing & automated supplier workflows",
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    Icon: Factory,
    detail: "Production planning & connected shop-floor execution",
  },
  {
    id: "supply-chain",
    label: "Supply Chain",
    Icon: Package,
    detail: "Inventory visibility, warehousing & logistics dispatch",
  },
];

export default function ModuleNavigation({
  activeModule,
  onChange,
  workflowLabel,
}) {
  const activeItem = MODULES.find((m) => m.id === activeModule);

  return (
    <div className="sap-module-nav-wrap">
      <div
        className="sap-module-nav"
        role="group"
        aria-label="Highlight SAP business modules"
        onMouseLeave={() => onChange(null)}
      >
        {MODULES.map(({ id, label, Icon }) => {
          const isActive = activeModule === id;
          return (
            <button
              key={id}
              type="button"
              className={`sap-module-btn${isActive ? " is-active" : ""}`}
              onMouseEnter={() => onChange(id)}
              onFocus={() => onChange(id)}
              onBlur={() => onChange(null)}
              onClick={() => onChange(isActive ? null : id)}
              aria-pressed={isActive}
            >
              <Icon className="sap-module-icon" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <p
        className={`sap-module-caption${activeItem ? " is-visible" : ""}`}
        aria-live="polite"
      >
        {activeItem ? activeItem.detail : workflowLabel}
      </p>
    </div>
  );
}
