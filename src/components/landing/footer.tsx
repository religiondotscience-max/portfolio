import { personalInfo } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full border-t">
      <div className="container flex h-14 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
