import { titleFont } from "@/config/fonts";
import { cn } from "@/shared/utils";

interface Props extends React.HTMLAttributes<HTMLHeadingElement> {}

/* prettier-ignore */
export const Title = ({ children,...props }: Props) => {
  return (
    <h1 {...props} className={cn("text-4xl text-foreground leading-tight font-bold", titleFont.className ,props.className)}>
      {children}
    </h1>
  );
};
