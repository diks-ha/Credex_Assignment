import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-semibold">Audit not found</h1>
        <p className="mt-3 text-muted-foreground">This audit may be private, expired, or created before Supabase was configured.</p>
        <Button asChild className="mt-6">
          <Link href="/">Create a new audit</Link>
        </Button>
      </div>
    </main>
  );
}
