import { AuditWorkspace } from "@/components/audit-workspace";
import { ShellHeader } from "@/components/shell-header";

export default function Home() {
  return (
    <main className="min-h-screen mesh-bg">
      <ShellHeader />
      <AuditWorkspace />
    </main>
  );
}
