import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import logoImg from "@/assets/logo.png";

export const ChatBubble = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-end gap-3">
      {open && (
        <div className="relative max-w-[260px] rounded-2xl rounded-br-sm bg-card p-4 shadow-elegant animate-scale-in">
          <button
            onClick={() => setOpen(false)}
            className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#111] text-white shadow-card hover:bg-primary"
            aria-label="Close chat"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-card">
              <img src={logoImg} alt="Elite Painting Solutions" className="h-full w-full object-contain" />
            </div>
            <p className="text-sm leading-relaxed text-card-foreground">
              Shoot me any questions, and I'll get back to you as soon as I have a minute! (I promise)
            </p>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#111] text-white shadow-glow transition-smooth hover:scale-110 hover:bg-primary"
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
};
