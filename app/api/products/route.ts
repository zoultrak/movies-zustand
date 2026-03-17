import { NextRequest, NextResponse } from "next/server"
import { Product } from "@/types/product"
import productsData from "@/data/products.json"

let productsStorage: Product[] | null = null

/**
 * Inicializa los productos en memoria si aún no existen.
 * Simula el comportamiento de un almacenamiento persistente
 * para efectos académicos.
 */
function initializeProducts(): Product[] {
    if (!productsStorage) {
        productsStorage = productsData as Product[]
    }
    return productsStorage
}

/**
 * Obtiene todos los productos
 */
function getProducts(): Product[] {
    return initializeProducts()
}

/**
 * Obtiene un producto por id
 */
function getProductById(id: string): Product | undefined {
    const products = initializeProducts()
    return products.find((product) => product.id === id)
}

/**
 * Endpoint GET
 *
 * Casos soportados:
 * /api/products
 * /api/products?id=prod-1
 */
export async function GET(request: NextRequest) {

    const { searchParams } = new URL(request.url)

    const id = searchParams.get("id")

    // Obtener un producto por id
    if (id) {
        const product = getProductById(id)

        if (!product) {
            return NextResponse.json(
                { message: "Producto no encontrado" },
                { status: 404 }
            )
        }

        return NextResponse.json(product, { status: 200 })
    }

    // Obtener todos los productos
    const products = getProducts()

    return NextResponse.json(products, { status: 200 })
}