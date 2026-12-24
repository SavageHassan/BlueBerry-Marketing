import { ArrowLeft, ArrowRight, CalendarDays, Captions, Check, Clock, Handshake, Megaphone, Menu, MessageCircle, PenLine, Play, Plus, Send, Target, UserSearch, Users, Video, X } from "lucide-react";

const ICONS = {
  arrow: ArrowRight,
  back: ArrowLeft,
  calendar: CalendarDays,
  captions: Captions,
  check: Check,
  clock: Clock,
  close: X,
  handshake: Handshake,
  megaphone: Megaphone,
  menu: Menu,
  message: MessageCircle,
  pen: PenLine,
  play: Play,
  plus: Plus,
  search: UserSearch,
  send: Send,
  target: Target,
  team: Users,
  video: Video,
};

export type IconName = keyof typeof ICONS;

/** Every icon on the site comes through here, so size and stroke stay consistent. */
export default function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  const Glyph = ICONS[name];
  return <Glyph aria-hidden strokeWidth={1.75} className={`shrink-0 ${className}`} />;
}
