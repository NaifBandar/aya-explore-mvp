export function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] toast-animate">
      <div className="bg-white/90 text-black px-5 py-3 rounded-full text-sm font-medium shadow-lg backdrop-blur-sm">
        {message}
      </div>
    </div>
  );
}
