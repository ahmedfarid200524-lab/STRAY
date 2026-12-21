const BG: Record<string, string> = {
  black: "bg-black border-white",
  gray: "bg-[rgb(97,95,95)] border-white",
  silver: "bg-[#c0c0c0] border-white",
  camel: "bg-[rgb(105,71,7)] border-white",
  cameo: "bg-[rgb(105,71,7)] border-[rgb(16,54,5)]",
};

export function Swatch({ colorClass, label }: { colorClass: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block h-5 w-5 rounded-full border ${BG[colorClass] ?? BG.black}`} />
      <span className="text-sm">{label}</span>
    </div>
  );
}
