import CategoriaForm from "../../../components/CategoriaForm";

export default function NovaCategoriaPage() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-gray-700">Nova categoria</h2>
      <CategoriaForm />
    </div>
  );
}