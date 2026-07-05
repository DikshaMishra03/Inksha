import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
};

export default function Button({ children }: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-xl",
        "bg-violet-700",
        "px-6 py-3",
        "font-medium",
        "text-white",
        "transition-all",
        "hover:bg-violet-800"
      )}
    >
      {children}
    </button>
  );
}