'use client';

import { useProductStore } from '@/store/productStore';
import Link from 'next/link';
import { Package, Smartphone, Laptop, Tv, Headset, Edit3, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ProductosPage() {
    // Obtenemos el listado actual del store global.
    const productos = useProductStore((state) => state.productos);
    // Estado local para saber cuándo el componente ya se montó (evita errores de hidratación).
    const [isMounted, setIsMounted] = useState(false);

    // Fix de hidratación: esperamos a montar antes de renderizar 
    // para evitar discrepancias de Zustand persist.
    useEffect(() => {
        setIsMounted(true);

        // Cada vez que otro tab actualiza el storage, rehidratar 
        // el store local.
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'product-storage') {
                useProductStore.persist.rehydrate();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);



    // Mientras no se monta, mostramos un loader simple para 
    // evitar errores de hidratación.
    if (!isMounted) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin">
            </div>
        </div>
    );


    console.log("productos", productos);

    return (
        <div className='flex flex-col gap-4'>
            {
                productos.map((p) => (
                    <div className='mx-5 flex flex-col gap-2 bg-sky-900/25 justify-center items-center'>
                        <div className='w-50'>
                            {p.nombre}
                        </div>
                        <div className='w-50'>
                            {p.cantidad}
                        </div>
                        <div className='w-50'>
                            {p.precio}
                        </div>

                        <div className='flex flex-row'>
                            <Link
                                className='bg-blue-800 rounded-2xl px-4 py-2'
                                href={`/productos/${p.id}`}                                
                            >
                                <Edit3 />

                            </Link>
                        </div>
                    </div>

                ))
            }

        </div>
    );


}