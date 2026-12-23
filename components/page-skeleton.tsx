export function PageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="animate-pulse pt-4 motion-reduce:animate-none sm:pt-8 [&_div]:rounded-[9px] [&_div]:bg-panel"
    >
      <div className="h-10 w-56" />
      <div className="mt-4 h-5 w-full max-w-[52ch]" />
      <div className="mt-2.5 h-5 w-2/3 max-w-[36ch]" />
      <div className="mt-14 aspect-[16/8] w-full" />
      <div className="mt-6 h-5 w-48" />
      <div className="mt-2.5 h-5 w-full max-w-[60ch]" />
    </div>
  );
}
