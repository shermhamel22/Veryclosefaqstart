import { useState } from "react";
import { PaintBucket, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logoImg from "@/assets/logo.png";

export const QuoteForm = ({ heading = "GET A FREE QUOTE" }: { heading?: string }) => {
  const { toast } = useToast();
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) {
      toast({ title: "Please agree to the terms", variant: "destructive" });
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      source: heading,
    };

    if (!payload.name || !payload.phone || !payload.message) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || "Request failed");
      }

      toast({
        title: "Quote request sent!",
        description: "We'll text or call you back as soon as we have a minute.",
      });
      form.reset();
      setAgreed(false);
    } catch (err) {
      toast({
        title: "Couldn't send your request",
        description:
          err instanceof Error
            ? err.message
            : "Please try again or call (555) 248-7390.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="quote" className="rounded-xl bg-primary p-6 text-primary-foreground shadow-elegant sm:p-8">
      <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-white p-1 shadow-yellow">
        <img src={logoImg} alt="Elite Painting Solutions logo" className="h-full w-full object-contain" />
      </div>
      <h2 className="heading-display mb-6 text-center text-3xl text-primary-foreground sm:text-4xl">
        {heading}
      </h2>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="qf-name" className="mb-1.5 block text-sm font-bold">Full Name *</label>
          <input
            id="qf-name"
            name="name"
            required
            type="text"
            placeholder="John Smith"
            disabled={submitting}
            className="w-full rounded-md border-0 bg-background px-4 py-3 text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-yellow-400 disabled:opacity-60"
          />
        </div>
        <div>
          <label htmlFor="qf-phone" className="mb-1.5 block text-sm font-bold">Phone *</label>
          <input
            id="qf-phone"
            name="phone"
            required
            type="tel"
            placeholder="(555) 555-1234"
            disabled={submitting}
            className="w-full rounded-md border-0 bg-background px-4 py-3 text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-yellow-400 disabled:opacity-60"
          />
        </div>
        <div>
          <label htmlFor="qf-msg" className="mb-1.5 block text-sm font-bold">Tell us about your project *</label>
          <textarea
            id="qf-msg"
            name="message"
            required
            rows={4}
            placeholder="Your message goes straight to my phone — I'll get back to you as soon as I'm available."
            disabled={submitting}
            className="w-full resize-none rounded-md border-0 bg-background px-4 py-3 text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-yellow-400 disabled:opacity-60"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            disabled={submitting}
            className="mt-1 h-4 w-4 cursor-pointer accent-yellow-400"
          />
          <span>
            I agree to{" "}
            <a href="/terms" className="font-semibold underline">
              terms &amp; conditions
            </a>{" "}
            provided by the company. By providing my phone number, I agree to receive text messages from the business.
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-[#111] py-4 font-display text-lg font-black tracking-wide text-white shadow-card transition-smooth hover:scale-[1.01] hover:bg-black disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <PaintBucket className="h-5 w-5" />
              Send My Request
            </>
          )}
        </button>
      </form>
    </div>
  );
};
