export function FeedToggle() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)]">
      <div className="flex items-center justify-center gap-8 py-4 px-6 bg-gradient-to-b from-black via-black/70 to-transparent">
        <button
          className="text-white/40 text-lg font-semibold transition-all py-1"
          disabled
        >
          Videos
        </button>
        <button
          className="text-white text-lg font-bold relative py-1"
        >
          Images
          <div className="absolute -bottom-0.5 left-0 right-0 h-[3px] bg-white rounded-full" />
        </button>
      </div>
    </div>
  );
}
