type CrosshairProps = {
  className?: string;
};

/** 17px amber plus centred on corners of featured panels. */
export function Crosshair({ className }: CrosshairProps) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className ?? ""}`}
    >
      <rect x="7.5" y="0" width="2" height="17" fill="#FFC45C" />
      <rect x="0" y="7.5" width="17" height="2" fill="#FFC45C" />
    </svg>
  );
}

export function PanelCrosshairs() {
  return (
    <>
      <Crosshair className="absolute -top-[8.5px] -left-[8.5px] z-10" />
      <Crosshair className="absolute -top-[8.5px] -right-[8.5px] z-10" />
      <Crosshair className="absolute -bottom-[8.5px] -left-[8.5px] z-10" />
      <Crosshair className="absolute -right-[8.5px] -bottom-[8.5px] z-10" />
    </>
  );
}
