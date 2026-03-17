import ProductList from "@/components/ProductList"
import { Product } from "@/types/product"

async function getProducts(): Promise<Product[]> {

  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store"
  })

  if (!res.ok) {
    throw new Error("Error al obtener productos")
  }

  return res.json()
}

export default async function Page() {

  const products = await getProducts()

  return (
    <main className="max-w-6xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-8">
        Lista de Productos
      </h1>

      <ProductList products={products} />

    </main>
  )
}