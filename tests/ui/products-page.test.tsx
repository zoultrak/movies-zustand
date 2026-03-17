import { render, screen } from "@testing-library/react"
import ProductList from "@/components/ProductList"
import { describe, it, expect } from "vitest"

const mockProducts = [
    {
        id: "prod-1",
        name: "Producto prueba",
        price: 100,
        description: "Descripción prueba"
    },
    {
        id: "prod-2",
        name: "Producto prueba 2",
        price: 200,
        description: "Descripción prueba"
    }
]

describe("Interfaz de productos", () => {

    it("debe renderizar la lista de productos", () => {

        render(<ProductList products={mockProducts} />)

        const list = screen.getByTestId("product-list")

        expect(list).toBeInTheDocument()

    })

    it("debe mostrar productos individuales", () => {

        render(<ProductList products={mockProducts} />)

        const product1 = screen.getByTestId("product-card-prod-1")
        const product2 = screen.getByTestId("product-card-prod-2")

        expect(product1).toBeInTheDocument()
        expect(product2).toBeInTheDocument()

    })

})