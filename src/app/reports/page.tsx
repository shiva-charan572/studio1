import { Header } from "@/components/header";
import ReportsClient from "./reports-client";

export default function ReportsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Header title="Incident Reports" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <ReportsClient />
      </main>
    </div>
  );
}
