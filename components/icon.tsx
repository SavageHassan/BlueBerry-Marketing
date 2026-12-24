const PATHS = {
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  pen: "M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 0l.500.500a2.100 2.100 0 0 1 0 3L8.500 19 4 20ZM14 6.500l3.500 3.500M13 20h7",
  video: "M4 6h10a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 14 18H4a1.500 1.500 0 0 1-1.500-1.500v-9A1.500 1.500 0 0 1 4 6ZM15.500 10.500l6-3.500v10l-6-3.500",
  megaphone: "M3 10v4a1 1 0 0 0 1 1h3l9 4.500v-15L7 9H4a1 1 0 0 0-1 1ZM7 15l1.500 5H11l-1.200-3.600M19.500 9.500a4 4 0 0 1 0 5",
  team: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2.500 20a6.500 6.500 0 0 1 13 0M16 4.500a3.500 3.500 0 0 1 0 6.200M18 14.200a6.500 6.500 0 0 1 3.500 5.800",
  calendar: "M4.500 5h15A1.500 1.500 0 0 1 21 6.500v13a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 19.500v-13A1.500 1.500 0 0 1 4.500 5ZM3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17.500h2",
  sparkle: "M11 4l1.800 5.200L18 11l-5.200 1.800L11 18l-1.800-5.200L4 11l5.200-1.800L11 4ZM19 15l.8 2.200L22 18l-2.200.8L19 21l-.8-2.200L16 18l2.200-.8L19 15Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3.500 2",
  share: "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.700 10.600l6.600-4M8.700 13.400l6.600 4",
  check: "M5 12.500l4.500 4.500L19 7.500",
  arrow: "M4 12h16M14 6l6 6-6 6",
};

export type IconName = keyof typeof PATHS;

export default function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      <path d={PATHS[name]} />
    </svg>
  );
}
