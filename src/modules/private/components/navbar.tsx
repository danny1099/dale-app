import { Logo, ThemeToggle, LangToggle } from "@/shared/components";

export const Navbar = () => {
  return (
    <header className="bg-background col-span-2 col-start-2 flex h-16 w-full flex-row items-center px-4 md:px-8">
      <Logo />

      <nav className="flex size-full flex-row items-center justify-end gap-4">
        <LangToggle />
        <ThemeToggle />
      </nav>
    </header>
  );
};
