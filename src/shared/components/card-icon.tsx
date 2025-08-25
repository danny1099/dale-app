import { cn } from "@/shared/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

/* prettier-ignore */
export const CardIcon = ({ children, className }: Props) => {
  return (
    <div className={cn("bg-primary text-primary-foreground flex h-7 w-7 items-center justify-center rounded-md", className)}>
      {children}
    </div>
  );
};
