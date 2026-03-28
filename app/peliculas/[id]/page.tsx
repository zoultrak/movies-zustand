'use client';

import { useParams, useRouter } from 'next/navigation';
import { useMovieStore } from '@/store/moviesStore';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function PeliculaDetallePage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const { peliculas, updatePelicula } = useMovieStore();

    const [isMounted, setIsMounted] = useState(false);
    const [pelicula, setPelicula] = useState(peliculas.find((p) => p.id === params.id));
    const [generoInput, setGeneroInput] = useState(
        peliculas.find((p) => p.id === params.id)?.genero.join(', ') ?? ''
    );

    useEffect(() => {
        setIsMounted(true);
        const currentMovie = peliculas.find(p => p.id === params.id);
        if (currentMovie) {
            setPelicula(currentMovie);
            setGeneroInput(currentMovie.genero.join(', '));
        }

        const handleStorageChange = (e: StorageEvent) => {
            const currentMovie = peliculas.find(p => p.id === params.id);
            if (currentMovie) {
                setPelicula(currentMovie);
                setGeneroInput(currentMovie.genero.join(', '));
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [peliculas, params.id]);

    if (!isMounted) return null;
    if (!pelicula) return <div className="p-10 text-center text-red-500 font-black">Película no encontrada</div>;

    const handleChange = (field: string, value: string | number | string[]) => {
        const updated = { ...pelicula, [field]: value };
        setPelicula(updated);
        updatePelicula(params.id, updated);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-6 md:p-12 font-sans transition-colors">
            <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-gray-800 rounded-[2rem] shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">

                {/* Área Visual */}
                <div className="p-12 bg-indigo-600 dark:bg-indigo-700 text-white flex flex-col justify-between">
                    <div>
                        <Link href="/peliculas" className="inline-flex items-center gap-2 mb-12 text-xs font-bold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors border border-white/10">
                            Volver al Listado
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                            {pelicula.titulo}
                        </h1>
                        <p className="text-indigo-100 font-medium mb-8 opacity-80 uppercase text-xs tracking-widest">
                            ID Película: #MOV-00{pelicula.id}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-100">Lanzamiento</span>
                            <span className="block text-2xl font-black mt-1">{pelicula.anioLanzamiento}</span>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-100">Recaudación</span>
                            <span className="block text-2xl font-black mt-1">
                                ${(pelicula.recaudacion / 1_000_000).toFixed(1)}M
                            </span>
                        </div>
                    </div>
                </div>

                {/* Área de Edición */}
                <div className="p-12 space-y-8">
                    <header className="mb-10 border-b border-gray-100 dark:border-gray-700 pb-4">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Editar Información</h2>
                    </header>

                    <div className="space-y-6">
                        <div className="group">
                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2 group-focus-within:text-indigo-500 transition-colors">
                                Título de la Película
                            </label>
                            <input
                                type="text"
                                value={pelicula.titulo}
                                onChange={(e) => handleChange('titulo', e.target.value)}
                                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-3 text-lg font-bold text-gray-800 dark:text-white focus:border-indigo-500 outline-none transition-all"
                            />
                        </div>

                        <div className="group">
                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2 group-focus-within:text-indigo-500 transition-colors">
                                Géneros (separados por coma)
                            </label>
                            <input
                                type="text"
                                value={generoInput}
                                onChange={(e) => setGeneroInput(e.target.value)}
                                onBlur={() => handleChange('genero', generoInput.split(',').map((g) => g.trim()).filter(Boolean))}
                                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-3 text-lg font-bold text-gray-800 dark:text-white focus:border-indigo-500 outline-none transition-all"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="group">
                                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2 group-focus-within:text-indigo-500 transition-colors">
                                    Año
                                </label>
                                <input
                                    type="number"
                                    value={pelicula.anioLanzamiento}
                                    onChange={(e) => handleChange('anioLanzamiento', Number(e.target.value))}
                                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-3 text-lg font-bold text-gray-800 dark:text-white focus:border-indigo-500 outline-none transition-all"
                                />
                            </div>
                            <div className="group">
                                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2 group-focus-within:text-indigo-500 transition-colors">
                                    Recaudación ($)
                                </label>
                                <input
                                    type="number"
                                    value={pelicula.recaudacion}
                                    onChange={(e) => handleChange('recaudacion', Number(e.target.value))}
                                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-3 text-lg font-bold text-gray-800 dark:text-white focus:border-indigo-500 outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>
                    
                </div>

            </div>
        </div>
    );
}