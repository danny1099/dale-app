"use client";
import { Toaster as Sonner } from "sonner";
import { useSystemTheme } from "@/shared/hooks";

type ToasterProps = React.ComponentProps<typeof Sonner>;

/* prettier-ignore */
export const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useSystemTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg group-[.toaster]:gap-3",
          description: "group-[.toast]:text-muted-foreground group-[.toast]:text-2xs group-[.toast]:-mt-1",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-accent group-[.toast]:text-accent-foreground",
          title: "group-[.toast]:font-medium group-[.toast]:text-xs",
        },
      }}
      {...props}
    />
  );
};
