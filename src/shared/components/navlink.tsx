import Link, { LinkProps } from "next/link";
import { VariantProps } from "class-variance-authority";
import { Icon, IconName } from "@/shared/components/icon";
import { ctaVariants } from "@/shared/variants";
import { cn } from "@/shared/utils";

interface Props extends LinkProps, VariantProps<typeof ctaVariants> {
  children: React.ReactNode;
  icon?: IconName;
  place?: "start" | "end";
  className?: string;
  isLoading?: boolean;
}

/* prettier-ignore */
export const Navlink = ({ children, variant, size, icon, place = 'start', isLoading, className, align = "start" , ...props }: Props) => {
  return (
    <Link {...props} className={cn(ctaVariants({ variant, size, className, align }), place === 'start' ? 'flex-row' : 'flex-row-reverse')}>
      {icon && <Icon name={isLoading ? "refresh" : icon} className="size-4" />}
      {children}
    </Link>
  )
}
