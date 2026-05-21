import Link from "next/link";
import { Button } from "@/components/ui/button";
import { confirmLeadEmail } from "@/services/audit-repository";

type Props = {
  params: Promise<{ token: string }>;
};

export default async function ConfirmEmailPage({ params }: Props) {
  const { token } = await params;
  const confirmed = await confirmLeadEmail(token);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="max-w-md text-center">
        <p className="text-sm font-medium text-primary">SpendLens</p>
        <h1 className="mt-3 text-3xl font-semibold">{confirmed ? "Email confirmed" : "Confirmation unavailable"}</h1>
        <p className="mt-3 text-muted-foreground">
          {confirmed
            ? "Your audit contact is verified. You can now share the audit link with your team."
            : "This link may have expired or already been used."}
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Back to audit</Link>
        </Button>
      </div>
    </main>
  );
}
