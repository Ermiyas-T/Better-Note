import { cn } from "@/lib/utils";

export const Logo = ({
  className,
  uniColor,
}: {
  className?: string;
  uniColor?: boolean;
}) => {
  return (
    <img
      src="/BetterNote.png"
      alt="BetterNote"
      className={cn("h-14 w-auto object-contain", className)}
    />
  );
};

export const LogoIcon = ({
  className,
  uniColor,
}: {
  className?: string;
  uniColor?: boolean;
}) => {
  return (
    <img
      src="/BetterNote.png"
      alt="BetterNote"
      className={cn("size-10 object-contain", className)}
    />
  );
};

export const LogoStroke = ({ className }: { className?: string }) => {
  return (
    <img
      src="/BetterNote.png"
      alt="BetterNote"
      className={cn("size-14 object-contain", className)}
    />
  );
};
