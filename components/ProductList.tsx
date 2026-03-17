import { Product } from "@/types/product"
import ProductCard from "./ProductCard"

interface Props {
    products: Product[]
}

export default function ProductList({ products }: Props) {
    return (
        <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-testid="product-list"
        >
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    )
}