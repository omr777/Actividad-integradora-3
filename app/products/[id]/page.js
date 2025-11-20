export default function ProductPage({ params }) {
  return (
    <div>
      <h1 className="text-2xl">Producto ID: {params.id}</h1>
      <p>Detalles del producto seleccionado.</p>
    </div>
  );
}
