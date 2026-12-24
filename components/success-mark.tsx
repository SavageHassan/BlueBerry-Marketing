/** A tick that draws itself inside a circle, with one soft ring spreading out. */
export default function SuccessMark() {
  return (
    <span aria-hidden className="relative grid size-18 place-items-center">
      <span className="absolute inset-0 rounded-full bg-mint-deep opacity-0 [animation:ring_1.1s_var(--ease-out-soft)_0.25s_backwards]" />
      <svg viewBox="0 0 72 72" className="relative size-full [animation:pop_0.6s_var(--ease-spring)_both]">
        <circle cx="36" cy="36" r="36" fill="#a9dcc6" />
        <path d="M22 37.500 32 47.500 51 27" pathLength={1} fill="none" stroke="#122428" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" className="[animation:draw_0.5s_var(--ease-out-soft)_0.3s_both]" />
      </svg>
    </span>
  );
}
