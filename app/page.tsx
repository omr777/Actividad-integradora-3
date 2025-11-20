import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center px-6">
      <div className="bg-gray-800/60 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border border-gray-700 max-w-xl w-full text-center">
        
        <h1 className="text-4xl font-extrabold mb-4 tracking-tight">
          Bienvenido a mi Prototipo en Next.js
        </h1>

        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
          Este proyecto demuestra el uso de componentes, rutas, navegación y un CRUD completo utilizando el potencial del framework Next.js.
        </p>

        <div className="mt-6">
          <Link
            href="/crud"
            className="inline-block bg-blue-600 hover:bg-blue-700 transition-colors px-6 py-3 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl"
          >
            Ir al CRUD
          </Link>
        </div>

      </div>
    </div>
  );
}

