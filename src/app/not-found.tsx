import Link from "next/link";
import { Mic2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-secondary/20 blur-[100px]" />

      <div className="relative flex flex-col items-center">
        <Mic2 className="h-12 w-12 text-secondary" />
        <h1 className="mt-6 font-heading text-8xl font-bold text-gradient sm:text-9xl">
          404
        </h1>
        <h2 className="mt-4 font-heading text-2xl font-semibold text-white sm:text-3xl">
          This Room Is Empty
        </h2>
        <p className="mt-3 max-w-md text-muted">
          Looks like this page hit a wrong note. Let&apos;s get you back to the
          main stage.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}
