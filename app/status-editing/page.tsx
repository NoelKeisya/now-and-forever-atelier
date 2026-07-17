import type { Metadata } from "next";
import EditingQueueBoard from "@/components/editing/EditingQueueBoard";

export const metadata: Metadata = {
  title: "Status Editing",
  description:
    "Pantau progress editing foto & video kamu secara realtime — tanpa perlu menghubungi admin.",
};

export default function StatusEditingPage() {
  return (
    <div className="section-padding bg-base min-h-screen">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-4">
          <p className="eyebrow mb-4">Status Editing</p>
          <h1 className="heading-lg text-3xl md:text-5xl text-ink">
            Pantau progress editingmu, realtime
          </h1>
          <p className="mt-4 text-base text-ink-secondary leading-relaxed">
            Nggak perlu tanya-tanya ke admin — cek sendiri sampai mana proses
            editing foto & video acara kamu.
          </p>
        </div>

        <div className="mt-14">
          <EditingQueueBoard />
        </div>
      </div>
    </div>
  );
}
