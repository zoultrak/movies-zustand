import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';


export interface Producto {
    id: string;
    nombre: string;
    cantidad: number;
    precio: number;
}


interface ProductState {
    productos: Producto[];
    updateProducto: (id: string, updatedData: Partial<Producto>) => void;
    resetProductos: () => void;
}


const initialProductos: Producto[] = [
    { id: '1', nombre: 'Laptop Pro 16"', cantidad: 15, precio: 2499 },
    { id: '2', nombre: 'Monitor 4K UltraWide', cantidad: 8, precio: 899 },
    { id: '3', nombre: 'Teclado Mecánico RGB', cantidad: 25, precio: 159 },
    { id: '4', nombre: 'Mouse Gamer Wireless', cantidad: 30, precio: 89 },
    { id: '5', nombre: 'Auriculares Hi-Fi Noise Cancelling', cantidad: 12, precio: 349 },
];


export const useProductStore = create<ProductState>()(
    persist(
        (set) => ({
            productos: initialProductos,
            updateProducto: (id, updatedData) =>
                set((state) => ({
                    productos: state.productos.map((p) =>
                        p.id === id ? { ...p, ...updatedData } : p
                    ),
                })),
            resetProductos: () => set({ productos: initialProductos }),
        }),
        {
            name: 'product-storage', // name of the item in storage (must be unique)
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
        }
    )
);