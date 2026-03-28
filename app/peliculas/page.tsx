'use client';

import { useMovieStore } from '@/store/moviesStore';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function PeliculasPage() {
    const [isMounted, setIsMounted] = useState(false);
    const peliculas = useMovieStore((state) => state.peliculas);
    const resetPeliculas = useMovieStore((state) => state.resetPeliculas);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-12 lg:px-24">
            <div className="max-w-6xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-gray-200 dark:border-gray-800 pb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">
                            Catálogo de Películas
                        </h1>
                    </div>

                    <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                        <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                            {peliculas.length} Películas Registradas
                        </span>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {peliculas.map((pelicula) => (
                        <Link
                            key={pelicula.id}
                            href={`/peliculas/${pelicula.id}`}
                            className="flex flex-col bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md hover:border-indigo-500 transition-all duration-200"
                        >
                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                                    {pelicula.titulo}
                                </h3>
                                <div className="flex flex-wrap gap-1">
                                    {pelicula.genero.map((g, index) => (
                                        <span key={index} className="text-[10px] uppercase font-bold px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                                            {g}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Año</p>
                                    <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                                        {pelicula.anioLanzamiento}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Recaudación</p>
                                    <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                        ${(pelicula.recaudacion / 1_000_000).toFixed(1)}M
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-end">
                                <span className="text-xs font-bold text-indigo-500">Ver detalles →</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}