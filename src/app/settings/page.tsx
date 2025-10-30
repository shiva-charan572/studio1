import { Header } from "@/components/header";

export default function SettingsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Header title="Settings" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">Settings will be available here.</p>
        </div>
      </main>
    </div>
  );
}
