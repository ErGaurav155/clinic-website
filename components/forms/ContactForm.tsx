"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/schema";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", requirement: "", message: "" }
  });

  async function onSubmit(values: ContactInput) {
    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      if (!response.ok) throw new Error("Could not send contact");
      toast.success("Message sent. Our clinic team will contact you shortly.");
      form.reset();
    } catch {
      toast.error("Could not send right now. Please call or WhatsApp the clinic.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field error={form.formState.errors.name?.message}><Input placeholder="Name" {...form.register("name")} /></Field>
        <Field error={form.formState.errors.phone?.message}><Input placeholder="Phone" {...form.register("phone")} /></Field>
        <Field error={form.formState.errors.email?.message}><Input placeholder="Email" type="email" {...form.register("email")} /></Field>
        <Field error={form.formState.errors.requirement?.message}><Input placeholder="Requirement" {...form.register("requirement")} /></Field>
      </div>
      <Field error={form.formState.errors.message?.message}><Textarea placeholder="Message" {...form.register("message")} /></Field>
      <Button disabled={loading} size="lg">
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        Send Message
      </Button>
    </form>
  );
}

function Field({ children, error }: { children: ReactNode; error?: string }) {
  return (
    <label className="grid gap-1.5">
      {children}
      {error ? <span className="text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}
