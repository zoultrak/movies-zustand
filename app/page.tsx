import ProductList from "@/components/ProductList"
import { Product } from "@/types/product"
import productsData from "@/data/products.json"

export default async function Page() {
    const products = productsData as Product[]

    return (
        <main className="max-w-6xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-8">
                Lista de Productos
            </h1>
            <ProductList products={products} />
        </main>
    )
}

