import { Product } from "@/types/product"
import productsData from "@/data/products.json"


/**
 * Nombre de la variable para acceder a localstorage
 */
const STORAGE_KEY = "products"

/**
 * Inicializa el almacenamiento si no existen datos
 */
export function initializeProducts(): void {
    if (typeof window === "undefined") return

    const storedProducts = localStorage.getItem(STORAGE_KEY)

    if (!storedProducts) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(productsData))
    }
}

/**
 * Obtiene todos los productos desde localStorage
 */
export function getProducts(): Product[] {
    if (typeof window === "undefined") return []

    initializeProducts()

    const data = localStorage.getItem(STORAGE_KEY)

    if (!data) return []

    return JSON.parse(data) as Product[]
}

/**
 * Obtiene un producto por su id
 */
export function getProductById(id: string): Product | undefined {
    const products = getProducts()

    return products.find((product) => product.id === id)
}

/**
 * Guarda productos en localStorage
 */
export function saveProducts(products: Product[]): void {
    if (typeof window === "undefined") return

    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}