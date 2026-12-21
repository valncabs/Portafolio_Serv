/** Bandera de Colombia (proporción 3:2, amarillo la mitad superior) */
export default function Flag({ className = "h-3.5 w-auto" }) {
  return (
    <svg viewBox="0 0 6 4" className={`shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)] ${className}`} aria-hidden="true">
      <rect width="6" height="2" fill="#fcd116" />
      <rect y="2" width="6" height="1" fill="#003893" />
      <rect y="3" width="6" height="1" fill="#ce1126" />
    </svg>
  );
}
