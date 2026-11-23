import MetaForm from "@/app/components/MetaForm";

export default function NovaMetaPage() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-gray-700">Nova meta</h2>
      <MetaForm />
    </div>
  );
}