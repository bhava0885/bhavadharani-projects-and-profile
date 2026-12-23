import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";

type Fields = "name" | "email" | "subject" | "message";
const empty = { name: "", email: "", subject: "", message: "", trap: "" };

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setValues(empty);
        toast.success("Message sent. Thank you for reaching out!");
      } else {
        toast.error("Your message could not be sent. Please try again.");
      }
    },
    onError: () => toast.error("Your message could not be sent. Please try again."),
  });

  const set = (field: keyof typeof empty) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setSent(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const fieldClass = "bg-background h-12 rounded-xl px-4 text-base md:text-sm";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            autoComplete="name"
            className={fieldClass}
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? <p className="text-destructive text-sm">{errors.name}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <p className="text-destructive text-sm">{errors.email}</p> : null}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          id="contact-subject"
          className={fieldClass}
          value={values.subject}
          onChange={(e) => set("subject")(e.target.value)}
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject ? <p className="text-destructive text-sm">{errors.subject}</p> : null}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={6}
          className="bg-background rounded-xl px-4 py-3 text-base md:text-sm"
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <p className="text-destructive text-sm">{errors.message}</p> : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(e) => set("trap")(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" variant="hero" size="pill" disabled={mutation.isPending}>
          <Send />
          {mutation.isPending ? "Sending…" : "Send Message"}
        </Button>
        {sent ? (
          <p role="status" className="text-primary inline-flex items-center gap-2 text-sm font-medium">
            <CheckCircle2 className="size-4" />
            Your message has been sent.
          </p>
        ) : null}
      </div>
    </form>
  );
}
