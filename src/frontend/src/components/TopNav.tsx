import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FlaskConical, LogIn, LogOut, Search, User } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const NAV_LINKS = [
  "Dashboard",
  "Projects",
  "Dataset",
  "Models",
  "Analysis",
  "Resources",
  "Account",
];

export function TopNav() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success" && !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <header className="fixed top-0 left-14 right-0 h-14 bg-card border-b border-border flex items-center px-6 gap-6 z-10">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-2">
        <div
          className="w-7 h-7 rounded flex items-center justify-center"
          style={{ background: "oklch(0.588 0.103 175)" }}
        >
          <FlaskConical className="w-4 h-4 text-white" />
        </div>
        <span className="font-semibold text-foreground text-[15px] tracking-tight">
          BioCompAI
        </span>
      </div>

      {/* Nav links */}
      <nav className="hidden lg:flex items-center gap-1">
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            type="button"
            data-ocid={`nav.${link.toLowerCase()}.link`}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              link === "Dashboard"
                ? "text-foreground bg-secondary"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {link}
          </button>
        ))}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          data-ocid="nav.search_input"
          placeholder="Search..."
          className="pl-9 w-52 h-8 text-sm bg-secondary border-0 focus-visible:ring-1"
        />
      </div>

      {/* Auth */}
      {isLoggedIn ? (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <User className="w-4 h-4" />
            <span className="hidden lg:inline text-xs font-mono">
              {identity.getPrincipal().toString().slice(0, 8)}…
            </span>
          </div>
          <Button
            data-ocid="nav.logout.button"
            variant="ghost"
            size="sm"
            onClick={clear}
            className="h-8 text-xs"
          >
            <LogOut className="w-3.5 h-3.5 mr-1" />
            Sign Out
          </Button>
        </div>
      ) : (
        <Button
          data-ocid="nav.login.button"
          size="sm"
          onClick={login}
          disabled={isLoggingIn}
          className="h-8 text-xs"
          style={{ background: "oklch(0.588 0.103 175)", color: "white" }}
        >
          <LogIn className="w-3.5 h-3.5 mr-1" />
          {isLoggingIn ? "Signing in…" : "Sign In"}
        </Button>
      )}
    </header>
  );
}
