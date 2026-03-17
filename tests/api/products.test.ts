import { describe, it, expect } from "vitest"
import { GET } from "@/app/api/products/route"
import { NextRequest } from "next/server"

describe("API /api/products", () => {

  it("debe retornar la lista de productos", async () => {

    const request = new NextRequest(
      "http://localhost:3000/api/products"
    )

    const response = await GET(request)

    const data = await response.json()

    expect(response.status).toBe(200)
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThan(0)

  })

  it("debe retornar un producto por id", async () => {

    const request = new NextRequest(
      "http://localhost:3000/api/products?id=prod-01"
    )

    const response = await GET(request)

    const product = await response.json()

    expect(response.status).toBe(200)
    expect(product.id).toBe("prod-01")

  })

})