import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/profile";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Yami Patel on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#286B53]/20 bg-[#174C3C] px-4 py-3 text-sm font-medium text-[#FFFEFA] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#286B53] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174C3C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5EF]"
    >
      <MessageCircle className="size-4 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
