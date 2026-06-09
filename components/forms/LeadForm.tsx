"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { clinicConfig } from "@/lib/clinicConfig";
import { leadSchema, type LeadInput } from "@/lib/schema";
import { whatsappUrl } from "@/lib/utils";

export function LeadForm() {
  const [loading, setLoading] = useState(false);
  const form = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { name: "", phone: "", service: "", date: "", time: "", symptoms: "" }
  });

  async function onSubmit(values: LeadInput) {
    setLoading(true);
    try {
      const payload = {
        fullName: values.name,
        phone: values.phone,
        service: values.service,
        date: values.date,
        time: values.time,
        message: values.symptoms,
        doctor: "Ad landing page lead"
      };
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Could not send lead");
      toast.success("Request sent. WhatsApp confirmation is opening.");
      const message = `Hi, I want to book a clinic appointment.\nName: ${values.name}\nPhone: ${values.phone}\nService: ${values.service}\nDoctor: Any available doctor\nDate: ${values.date}\nTime: ${values.time}\nSymptoms: ${values.symptoms || ""}`;
      window.location.assign(whatsappUrl(clinicConfig.whatsappNumber, message));
    } catch {
      toast.error("Could not send right now. Please call or WhatsApp the clinic.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <Field error={form.formState.errors.name?.message}><Input placeholder="Name" {...form.register("name")} /></Field>
      <Field error={form.formState.errors.phone?.message}><Input placeholder="Phone" {...form.register("phone")} /></Field>
      <Field error={form.formState.errors.service?.message}>
        <Select {...form.register("service")}>
          <option value="">Service Needed</option>
          {clinicConfig.services.map((service) => <option key={service.title}>{service.title}</option>)}
        </Select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field error={form.formState.errors.date?.message}><Input type="date" {...form.register("date")} /></Field>
        <Field error={form.formState.errors.time?.message}><Input type="time" {...form.register("time")} /></Field>
      </div>
      <Field><Textarea placeholder="Symptoms" {...form.register("symptoms")} /></Field>
      <Button disabled={loading} size="lg">
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        Get WhatsApp Confirmation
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
