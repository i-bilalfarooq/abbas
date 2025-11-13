import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";

export function Header() {
  return (
    <header className="py-4 border-b sticky top-0 bg-background/95 backdrop-blur-sm z-10">
      <div className="container mx-auto flex justify-between items-center px-4">
        <div className="flex items-center gap-2">
          <Icons.logo className="h-7 w-7 text-accent" />
          <h1 className="text-xl font-headline font-bold text-foreground">
            Abbas Real Estate
          </h1>
        </div>
        <Button variant="outline" className="hidden sm:inline-flex border-accent text-accent hover:bg-accent hover:text-accent-foreground">Contact Us</Button>
      </div>
    </header>
  );
}
