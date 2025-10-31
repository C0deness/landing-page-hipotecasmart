export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/Logo_clearmode.png"
        alt=""
        className="h-10 sm:h-12 w-auto object-contain"
      />
      <span className="font-bold text-xl sm:text-2xl tracking-tight text-foreground">
        Hipoteca Smart
      </span>
    </div>
  );
}
