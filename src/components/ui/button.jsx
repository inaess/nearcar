import { cn } from "../../lib/utils";

const buttonVariants = {
  default: "bg-[#735af3] text-white hover:bg-[#5d48d9]",
  outline: "border border-gray-300 bg-transparent hover:bg-gray-50",
};

export function Button({ 
  className, 
  variant = "default", 
  children, 
  ...props 
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 bg-white",
        buttonVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

