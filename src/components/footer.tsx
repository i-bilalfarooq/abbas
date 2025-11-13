export function Footer() {
  return (
    <footer className="py-6 mt-12 border-t bg-card">
      <div className="container mx-auto text-center text-muted-foreground">
        <p className="text-sm">&copy; {new Date().getFullYear()} Abbas Real Estate Online. All rights reserved.</p>
        <p className="text-xs mt-2">
          This is a fictional website for an educational project. Mortgage calculator is for estimation purposes only.
        </p>
      </div>
    </footer>
  );
}
