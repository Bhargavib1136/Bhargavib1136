import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  BarChart3,
  BookOpen,
  BrainCircuit,
  Database,
  FlaskConical,
  HelpCircle,
  LayoutDashboard,
  Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Database, label: "Dataset" },
  { icon: BrainCircuit, label: "Models" },
  { icon: BarChart3, label: "Analysis" },
  { icon: FlaskConical, label: "Projects" },
  { icon: BookOpen, label: "Resources" },
];

const BOTTOM_ITEMS = [
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help" },
];

export function Sidebar() {
  return (
    <aside
      className="fixed left-0 top-0 h-full w-14 flex flex-col items-center py-4 z-20"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.215 0.042 210) 0%, oklch(0.165 0.038 205) 100%)",
      }}
    >
      {/* Logo mark */}
      <div
        className="w-8 h-8 rounded-md flex items-center justify-center mb-6"
        style={{ background: "oklch(0.588 0.103 175)" }}
      >
        <FlaskConical className="w-4 h-4 text-white" />
      </div>

      <TooltipProvider delayDuration={200}>
        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  data-ocid={`sidebar.${label.toLowerCase()}.link`}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    active
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="sr-only">{label}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">{label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>

        <div className="flex flex-col gap-1 mt-auto">
          {BOTTOM_ITEMS.map(({ icon: Icon, label }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  data-ocid={`sidebar.${label.toLowerCase()}.link`}
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span className="sr-only">{label}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">{label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </aside>
  );
}
