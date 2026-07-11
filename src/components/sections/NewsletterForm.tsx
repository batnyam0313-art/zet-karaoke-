"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Send, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useToast } from "@/context/ToastContext";
import { newsletterSchema, type NewsletterSchema } from "@/lib/validations/booking";

export function NewsletterForm({ className }: { className?: string }) {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterSchema>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async (data: NewsletterSchema) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Subscription failed");
      toast({
        title: "You're subscribed!",
        description: "Look out for exclusive ZET offers in your inbox.",
        variant: "success",
      });
      reset();
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again in a moment.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("space-y-2", className)} noValidate>
      <div className="flex gap-2">
        <Input
          type="email"
          placeholder="Your email address"
          aria-label="Email address"
          {...register("email")}
        />
        <Button type="submit" size="icon" disabled={submitting} aria-label="Subscribe">
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </div>
      {errors.email && <p className="text-xs text-secondary">{errors.email.message}</p>}
    </form>
  );
}
