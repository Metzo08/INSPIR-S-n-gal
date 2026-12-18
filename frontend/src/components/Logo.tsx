import Image from "next/image";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", showText = true, size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };
  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className={`${sizes[size]} rounded-full bg-gradient-to-br from-sky-500 to-gold-500 flex items-center justify-center text-white font-black shadow-lg`}
      >
        {/* Fallback if no logo image is set */}
        <span className="text-sm font-black">!</span>
      </div>
      {showText && (
        <span className={`font-black text-zinc-900 ${textSizes[size]}`}>
          INSP!R Sénégal
        </span>
      )}
    </div>
  );
}
