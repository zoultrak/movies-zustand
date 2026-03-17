import { Product } from "@/types/product"

interface Props {
    product: Product
}

export default function ProductCard({ product }: Props) {
    return (
        <div
            className="border rounded-lg shadow-md p-4 bg-slate-900/50 "
            data-testid={`product-card-${product.id}`}
        >
            <h2 className="text-xl font-semibold mb-2">
                {product.name}
            </h2>

            <p className="text-gray-500 mb-3">
                {product.description}
            </p>

            <p className="text-lg font-bold text-blue-600 text-end">
                ${product.price}
            </p>
        </div>
    )
}


