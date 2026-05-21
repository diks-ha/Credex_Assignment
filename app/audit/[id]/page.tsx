import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResultsPanel } from "@/components/audit-workspace";
import { ShellHeader } from "@/components/shell-header";
import { Button } from "@/components/ui/button";
import { getAudit } from "@/services/audit-repository";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const audit = await getAudit(id);
  if (!audit) return { title: "Audit not found" };

  return {
    title: `${audit.input.lead.company} AI Spend Audit`,
    description: `${audit.input.lead.company} can potentially save $${Math.round(audit.totals.annualSavings).toLocaleString()} annually on AI tools.`,
    openGraph: {
      title: `${audit.input.lead.company} AI Spend Audit`,
      description: audit.summary,
      type: "article",
      url: `/audit/${id}`
    }
  };
}

export default async function PublicAuditPage({ params }: Props) {
  const { id } = await params;
  const audit = await getAudit(id);
  if (!audit) notFound();

  return (
    <main className="min-h-screen mesh-bg">
      <ShellHeader />
      <section className="container grid gap-6 py-10 lg:grid-cols-[0.8fr_1fr]">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-primary">Shared audit</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-normal">{audit.input.lead.company} AI spend snapshot</h1>
          <p className="mt-4 text-muted-foreground">
            This public view hides raw lead data while keeping savings, recommendations, and executive summary shareable.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Run your own audit</Link>
          </Button>
        </div>
        <ResultsPanel result={audit} />
      </section>
    </main>
  );
}
