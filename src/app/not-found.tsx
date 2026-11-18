import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="inline-flex p-4 rounded-2xl bg-surface border border-surface-border text-accent mb-2">
          <Terminal className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium bg-accent/10 text-accent border border-accent/20">
            404 — Page Not Found
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100">
            Route does not exist
          </h1>
          <p className="text-sm text-zinc-400">
            The page or resource you are attempting to access could not be found.
          </p>
        </div>
        <div>
          <Button href="/" variant="primary" icon={<ArrowLeft className="w-4 h-4" />}>
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

