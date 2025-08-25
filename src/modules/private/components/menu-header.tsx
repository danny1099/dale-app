import { cn } from "@/shared/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export const MenuHeader = ({ children, className }: Props) => {
  return <div className={cn("bg-background flex h-16 w-full items-center px-6", className)}>{children}</div>;
};
