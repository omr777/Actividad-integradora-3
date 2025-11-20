export default function ProductCard({ title, price }) {
  return (
    <div className="border p-4 rounded shadow-sm hover:shadow-md transition">
      <h3 className="font-bold">{title}</h3>
      <p>${price}</p>
    </div>
  );
}
