import ProductCard from "../../components/ProductCard";

export default function Products() {
  const productos = [
    { id: 1, name: "Laptop", price: 15000 },
    { id: 2, name: "Mouse", price: 350 },
    { id: 3, name: "Teclado", price: 500 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Productos</h1>
      <div className="grid grid-cols-3 gap-4 mt-4">
        {productos.map((p) => (
          <ProductCard key={p.id} title={p.name} price={p.price} />
        ))}
      </div>
    </div>
  );
}
