export function ActionButton({ icon: Icon, count, onClick, active, activeColor = 'text-red-500', className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 btn-press transition-transform ${className}`}
    >
      <div className={`w-12 h-12 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm ${active ? activeColor : 'text-white'}`}>
        <Icon size={26} fill={active ? 'currentColor' : 'none'} strokeWidth={2} />
      </div>
      {count !== undefined && (
        <span className="text-white text-xs font-medium drop-shadow-lg">{count}</span>
      )}
    </button>
  );
}
