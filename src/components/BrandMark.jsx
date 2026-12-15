export function BrandMark({ light = false, compact = false }) {
  const strokeColor = light ? '#F5F1E9' : '#30271F';
  const accentColor = light ? '#E8DFD1' : '#76563E';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 xl:gap-3 select-none min-w-0">
      <svg
        width={compact ? 26 : 34}
        height={compact ? 26 : 34}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="2"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <path
          d="M9 11L13.5 25L18 14L22.5 25L27 11"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 27.5H25"
          stroke={accentColor}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-none min-w-0">
        <span
          className={`font-serif font-semibold uppercase whitespace-nowrap ${
            compact
              ? 'text-[15px] sm:text-[17px] xl:text-xl tracking-[0.1em] xl:tracking-[0.16em]'
              : 'text-lg sm:text-xl tracking-[0.14em] sm:tracking-[0.16em]'
          } ${light ? 'text-[#F5F1E9]' : 'text-[#30271F]'}`}
        >
          Woodcraft Living
        </span>
        {!compact && (
          <span
            className={`text-[10px] tracking-[0.2em] uppercase mt-1 ${
              light ? 'text-[#E8DFD1]/80' : 'text-[#76563E]'
            }`}
          >
            Architectural Furniture Atelier
          </span>
        )}
      </div>
    </div>
  );
}
