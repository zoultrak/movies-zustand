'use client';

// Hooks de Next para leer parámetros dinámicos y controlar la navegación del router.
import { useParams, useRouter } from 'next/navigation';
// Acceso al store de productos para leer y mutar inventario persistido.
import { useProductStore } from '@/store/productStore';
// Hooks de React para manejar estado interno y efectos secundarios.
import { useEffect, useState } from 'react';
// Enlaces Next para volver al listado principal sin hacer refresh completo.
import Link from 'next/link';
// Iconografía de Lucide para ilustrar acciones y datos dentro de la ficha.
import { ArrowLeft, Save, ShoppingCart, TrendingUp, Cpu, Info } from 'lucide-react';

export default function ProductoDetallePage() {
    // Parámetros de la ruta (el id del producto).
    const params = useParams();
    // Router de Next disponible para navegación programática si se requiere.
    const router = useRouter();
    // Lista completa del inventario actual desde el store.
    const products = useProductStore((state) => state.productos);
    // Acción para actualizar cualquier producto dentro del store persistido.
    const updateProducto = useProductStore((state) => state.updateProducto);


    // Estado local con el producto que coincide con el id de la ruta.
    // se usa el parámetro id tomado de la url
    // se compara con cada elemento de productos
    // en la condicion se comparan los ids
    const [producto, setProducto] = useState(products.find(p => p.id === params.id));
    // Indicador para esperar a que el cliente esté listo y evitar render condicional prematuro.
    const [isMounted, setIsMounted] = useState(false);


    useEffect(() => {
        setIsMounted(true);
        // Mantener el producto sincronizado si el store muta desde otro lugar (o pestaña).
        const currentProduct = products.find(p => p.id === params.id);
        if (currentProduct) {
            setProducto(currentProduct);
        }

        // Listener para rehidratar el store si otro tab modifica el almacenamiento.
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'product-storage') {
                useProductStore.persist.rehydrate();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [products, params.id]);

    if (!isMounted) return null;
    if (!producto) return <div className="p-10 text-center text-red-500 font-black">Producto no encontrado</div>;

    
    // Controla inputs para aplicar cambios locales y en el store global.
    const handleChange = (field: string, value: string | number) => {
        const newData = { ...producto, [field]: value };
        setProducto(newData);
        updateProducto(producto.id, { [field]: value });
    };


    return (
        <>

            <div className="group">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2 group-focus-within:text-indigo-500 transition-colors">
                    Nombre del Producto
                </label>
                <input
                    type="text"
                    value={producto.nombre}
                    onChange={(e) => handleChange('nombre', e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-700/50 rounded-2xl px-5 py-4 text-lg font-bold text-slate-800 dark:text-white focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-700"
                />
            </div>

            <div className="group">
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2 group-focus-within:text-indigo-500 transition-colors">
                    Precio
                </label>
                <input
                    type="text"
                    value={producto.precio}
                    onChange={(e) => handleChange('precio', e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900/50 border-2 border-slate-100 dark:border-slate-700/50 rounded-2xl px-5 py-4 text-lg font-bold text-slate-800 dark:text-white focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-700"
                />
            </div>
        </>
    );
}
