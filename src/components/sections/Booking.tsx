"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarDays,
  Clock,
  Users,
  Loader2,
  CheckCircle2,
  PartyPopper,
  Copy,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ROOMS } from "@/lib/data/rooms";
import { bookingSchema, type BookingSchema } from "@/lib/validations/booking";
import { formatCurrency, cn } from "@/lib/utils";
import { useBooking } from "@/context/BookingContext";
import { useToast } from "@/context/ToastContext";

const TIME_SLOTS = [
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM",
  "10:00 PM", "11:00 PM", "12:00 AM", "1:00 AM",
];

export function Booking() {
  const { selectedRoom, clearSelectedRoom } = useBooking();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    code: string;
    data: BookingSchema;
  } | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<BookingSchema>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      roomType: "",
      guests: 2,
      specialRequest: "",
    },
  });

  useEffect(() => {
    if (selectedRoom) {
      setValue("roomType", selectedRoom, { shouldValidate: true });
      clearSelectedRoom();
    }
  }, [selectedRoom, setValue, clearSelectedRoom]);

  const watched = watch();
  const activeRoom = ROOMS.find((room) => room.name === watched.roomType);
  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (data: BookingSchema) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error("Booking failed");

      setConfirmation({ code: json.confirmationCode, data });
      reset();
    } catch {
      toast({
        title: "Booking failed",
        description: "Please check your details and try again.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="section-padding relative bg-[#080808]">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Booking"
          title="Reserve Your Room"
          description="Secure your private karaoke room in under a minute."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="glass-strong space-y-5 rounded-3xl p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Customer Name</Label>
                <Input id="name" placeholder="Enkhbat Batbayar" {...register("name")} />
                {errors.name && <p className="text-xs text-secondary">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" placeholder="+976 9911 2233" {...register("phone")} />
                {errors.phone && <p className="text-xs text-secondary">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="text-xs text-secondary">{errors.email.message}</p>}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" min={today} {...register("date")} />
                {errors.date && <p className="text-xs text-secondary">{errors.date.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Time</Label>
                <Controller
                  control={control}
                  name="time"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a time" />
                      </SelectTrigger>
                      <SelectContent>
                        {TIME_SLOTS.map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.time && <p className="text-xs text-secondary">{errors.time.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Room Type</Label>
                <Controller
                  control={control}
                  name="roomType"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a room" />
                      </SelectTrigger>
                      <SelectContent>
                        {ROOMS.map((room) => (
                          <SelectItem key={room.id} value={room.name}>
                            {room.name} ({room.capacity})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.roomType && (
                  <p className="text-xs text-secondary">{errors.roomType.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="guests">Guests</Label>
                <Input
                  id="guests"
                  type="number"
                  min={1}
                  max={30}
                  {...register("guests", { valueAsNumber: true })}
                />
                {errors.guests && (
                  <p className="text-xs text-secondary">{errors.guests.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequest">Special Request (optional)</Label>
              <Textarea
                id="specialRequest"
                placeholder="Birthday decorations, dietary needs, accessibility, etc."
                {...register("specialRequest")}
              />
              {errors.specialRequest && (
                <p className="text-xs text-secondary">{errors.specialRequest.message}</p>
              )}
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing Reservation...
                </>
              ) : (
                "Confirm Reservation"
              )}
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass h-fit rounded-3xl p-6 sm:p-8 lg:col-span-2"
          >
            <h3 className="font-heading text-lg font-bold text-white">
              Reservation Summary
            </h3>
            <div className="mt-6 space-y-4 text-sm">
              <SummaryRow
                icon={CalendarDays}
                label="Date"
                value={watched.date || "Not selected"}
              />
              <SummaryRow icon={Clock} label="Time" value={watched.time || "Not selected"} />
              <SummaryRow
                icon={Users}
                label="Guests"
                value={watched.guests ? `${watched.guests} guests` : "Not selected"}
              />
            </div>

            <div className={cn("mt-6 rounded-2xl border border-white/10 p-4", !activeRoom && "opacity-50")}>
              <p className="text-xs uppercase tracking-widest text-white/40">Selected Room</p>
              <p className="mt-1 font-heading text-xl font-bold text-white">
                {activeRoom?.name ?? "Choose a room"}
              </p>
              {activeRoom && (
                <>
                  <p className="mt-1 text-xs text-muted">{activeRoom.capacity}</p>
                  <p className="mt-3 font-heading text-2xl font-bold text-accent">
                    {formatCurrency(activeRoom.pricePerHour)}
                    <span className="text-xs text-muted">/hour</span>
                  </p>
                </>
              )}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted">
              A member of our reservations team will confirm your booking via
              phone or email within 30 minutes.
            </p>
          </motion.div>
        </div>
      </div>

      <Dialog
        open={!!confirmation}
        onOpenChange={(open) => !open && setConfirmation(null)}
      >
        <DialogContent>
          {confirmation && (
            <>
              <DialogHeader className="items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/15"
                >
                  <CheckCircle2 className="h-9 w-9 text-accent" />
                </motion.div>
                <DialogTitle className="mt-2">Reservation Confirmed!</DialogTitle>
                <DialogDescription>
                  <PartyPopper className="mr-1 inline h-4 w-4 text-secondary" />
                  We can&apos;t wait to see you at ZET, {confirmation.data.name.split(" ")[0]}.
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-2xl border border-dashed border-accent/40 bg-accent/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40">
                      Confirmation Code
                    </p>
                    <p className="font-heading text-xl font-bold text-accent">
                      {confirmation.code}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(confirmation.code);
                      toast({ title: "Copied to clipboard", variant: "info" });
                    }}
                    aria-label="Copy confirmation code"
                    className="rounded-full border border-white/15 p-2 text-white/60 hover:text-white"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm text-white/80">
                <p>
                  <span className="text-white/40">Room:</span> {confirmation.data.roomType}
                </p>
                <p>
                  <span className="text-white/40">Date &amp; Time:</span>{" "}
                  {confirmation.data.date} at {confirmation.data.time}
                </p>
                <p>
                  <span className="text-white/40">Guests:</span> {confirmation.data.guests}
                </p>
              </div>

              <Button className="w-full" onClick={() => setConfirmation(null)}>
                Done
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-3">
      <span className="flex items-center gap-2 text-muted">
        <Icon className="h-4 w-4 text-accent" />
        {label}
      </span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );
}
