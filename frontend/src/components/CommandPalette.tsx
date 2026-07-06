import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { 
  CommandDialog, 
  CommandInput, 
  CommandList, 
  CommandEmpty, 
  CommandGroup, 
  CommandItem, 
  CommandSeparator 
} from "@/components/ui/command";
import { useTheme } from "@/components/ThemeProvider";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  ShoppingCart, 
  Package, 
  Boxes, 
  Activity, 
  Sun, 
  Moon, 
  Settings, 
  Skull 
} from "lucide-react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [crash, setCrash] = useState(false);
  const navigate = useNavigate();
  const { setTheme } = useTheme();

  // Listen to keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Listen to global open command palette events (from header search click)
  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("open-command-palette", handleOpen);
    return () => window.removeEventListener("open-command-palette", handleOpen);
  }, []);

  const runCommand = (action: () => void) => {
    action();
    setOpen(false);
  };

  // Simulate a component rendering error to test the ErrorBoundary
  if (crash) {
    throw new Error("Client-side simulation crash: triggered from Command Palette.");
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search modules..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        
        {/* Navigation Group */}
        <CommandGroup heading="Modules & Views">
          <CommandItem onSelect={() => runCommand(() => navigate("/cockpit"))}>
            <LayoutDashboard className="mr-2 h-4 w-4 text-blueprint" />
            <span>Cockpit Dashboard</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate("/production/floor"))}>
            <Activity className="mr-2 h-4 w-4 text-blueprint" />
            <span>Production Floor Telemetry</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate("/customers/abc-industries"))}>
            <Users className="mr-2 h-4 w-4 text-blueprint" />
            <span>CRM Customers</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate("/quotations/QT-2045"))}>
            <FileText className="mr-2 h-4 w-4 text-blueprint" />
            <span>Sales Quotations</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate("/orders/SO-3193"))}>
            <ShoppingCart className="mr-2 h-4 w-4 text-blueprint" />
            <span>Sales Orders</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate("/products/a4-copier-75"))}>
            <Package className="mr-2 h-4 w-4 text-blueprint" />
            <span>Product Catalog</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => navigate("/inventory/a4-copier-75"))}>
            <Boxes className="mr-2 h-4 w-4 text-blueprint" />
            <span>Inventory & Warehouses</span>
          </CommandItem>
        </CommandGroup>
        
        <CommandSeparator />
        
        {/* Theme Toggles */}
        <CommandGroup heading="Aesthetics & Theme">
          <CommandItem onSelect={() => runCommand(() => { setTheme("light"); toast.success("Switched to Light mode"); })}>
            <Sun className="mr-2 h-4 w-4 text-amber-500" />
            <span>Set Light Theme</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => { setTheme("dark"); toast.success("Switched to Dark mode"); })}>
            <Moon className="mr-2 h-4 w-4 text-blue-400" />
            <span>Set Dark Theme</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => { setTheme("system"); toast.success("Theme set to System default"); })}>
            <Settings className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Use System Theme</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {/* Diagnostics & Testing */}
        <CommandGroup heading="Diagnostics & Testing">
          <CommandItem onSelect={() => {
            toast.info("Triggering simulated crash in 1 second...");
            setTimeout(() => setCrash(true), 1000);
            setOpen(false);
          }}>
            <Skull className="mr-2 h-4 w-4 text-destructive" />
            <span className="text-destructive font-semibold">Simulate UI Crash (Error Boundary Test)</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
