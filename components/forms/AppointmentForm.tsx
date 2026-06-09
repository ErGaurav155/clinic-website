"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { clinicConfig } from "@/lib/clinicConfig";
import { appointmentSchema, type AppointmentInput } from "@/lib/schema";
import { whatsappUrl } from "@/lib/utils";

export function AppointmentForm({ compact = false }: { compact?: boolean }) {
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const defaultService = params.get("service") || "";
  const defaultDoctor = params.get("doctor") || "";
  const form = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      age: "",
      gender: "",
      service: defaultService,
      doctor: defaultDoctor,
      date: "",
      time: "",
      message: ""
    }
  });

  const fieldClass = compact ? "grid gap-4 md:grid-cols-2" : "grid gap-5 md:grid-cols-2";
  const services = useMemo(() => clinicConfig.services.map((item) => item.title), []);
  const doctors = useMemo(() => clinicConfig.doctors.map((item) => item.name), []);

  async function onSubmit(values: AppointmentInput) {
    setLoading(true);
    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      if (!response.ok) throw new Error("Could not send appointment");
      toast.success("Appointment request sent. Opening WhatsApp confirmation.");
      const message = `Hi, I want to book a clinic appointment.\nName: ${values.fullName}\nPhone: ${values.phone}\nService: ${values.service}\nDoctor: ${values.doctor || "Any available doctor"}\nDate: ${values.date}\nTime: ${values.time}\nSymptoms: ${values.message || ""}`;
      window.location.assign(whatsappUrl(clinicConfig.whatsappNumber, message));
    } catch {
      toast.error("Could not send right now. Please call or WhatsApp the clinic.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className={fieldClass}>
        <Field error={form.formState.errors.fullName?.message}>
          <Input placeholder="Full Name" {...form.register("fullName")} />
        </Field>
        <Field error={form.formState.errors.phone?.message}>
          <Input placeholder="Phone Number" {...form.register("phone")} />
        </Field>
        {!compact ? (
          <>
            <Field error={form.formState.errors.email?.message}>
              <Input placeholder="Email" type="email" {...form.register("email")} />
            </Field>
            <Field>
              <Input placeholder="Patient Age" {...form.register("age")} />
            </Field>
            <Field>
              <Select {...form.register("gender")}>
                <option value="">Gender</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </Select>
            </Field>
          </>
        ) : null}
        <Field error={form.formState.errors.service?.message}>
          <Select {...form.register("service")}>
            <option value="">Service Required</option>
            {services.map((service) => <option key={service}>{service}</option>)}
          </Select>
        </Field>
        {!compact ? (
          <Field>
            <Select {...form.register("doctor")}>
              <option value="">Preferred Doctor</option>
              {doctors.map((doctor) => <option key={doctor}>{doctor}</option>)}
            </Select>
          </Field>
        ) : null}
        <Field error={form.formState.errors.date?.message}>
          <Input type="date" {...form.register("date")} />
        </Field>
        <Field error={form.formState.errors.time?.message}>
          <Input type="time" {...form.register("time")} />
        </Field>
      </div>
      <Field>
        <Textarea placeholder="Message / Symptoms" {...form.register("message")} />
      </Field>
      <Button className="w-full" disabled={loading} size="lg">
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        Confirm on WhatsApp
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
