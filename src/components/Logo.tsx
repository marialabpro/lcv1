export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="grid grid-cols-3 gap-[1px] w-6 h-6">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="bg-[#EE5F3F] rounded-sm" />
        ))}
      </div>
      <span className="text-[#113B5E] font-bold text-xl tracking-tight">LendingClub</span>
    </div>
  );
}
