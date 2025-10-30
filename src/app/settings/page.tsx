import { Header } from "@/components/header";
import SettingsClient from "./settings-client";

export default function SettingsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Header title="Settings" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-2xl space-y-8">
          <SettingsClient />
        </div>
      </main>
    </div>
  );
}
