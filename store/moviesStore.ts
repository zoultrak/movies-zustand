import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Pelicula {
    id: string;
    titulo: string;
    genero: string[];
    anioLanzamiento: number;
    recaudacion: number;
}

interface MovieState {
    peliculas: Pelicula[];
    updatePelicula: (id: string, data: Partial<Pelicula>) => void;
    resetPeliculas: () => void;
}

const initialPeliculas: Pelicula[] = [
    {
        id: '1',
        titulo: 'Inception',
        genero: ['Ciencia Ficción', 'Acción'],
        anioLanzamiento: 2010,
        recaudacion: 836800000
    },
    {
        id: '2',
        titulo: 'The Dark Knight',
        genero: ['Acción', 'Crimen', 'Drama'],
        anioLanzamiento: 2008,
        recaudacion: 1005000000
    },
    {
        id: '3',
        titulo: 'Interstellar',
        genero: ['Aventura', 'Drama', 'Ciencia Ficción'],
        anioLanzamiento: 2014,
        recaudacion: 677500000
    },
    {
        id: '4',
        titulo: 'Parasite',
        genero: ['Comedia', 'Drama', 'Thriller'],
        anioLanzamiento: 2019,
        recaudacion: 263100000
    },
    {
        id: '5',
        titulo: 'The Grand Budapest Hotel',
        genero: ['Aventura', 'Comedia', 'Crimen'],
        anioLanzamiento: 2014,
        recaudacion: 173000000
    },
];

export const useMovieStore = create<MovieState>()(
    persist(
        (set) => ({
            peliculas: initialPeliculas,

            updatePelicula: (id, data) =>
                set((state) => ({
                    peliculas: state.peliculas.map((p) =>
                        p.id === id ? { ...p, ...data } : p
                    ),
                })),

            resetPeliculas: () => set({ peliculas: initialPeliculas }),
        }),
        {
            name: 'movie-storage',
            storage: createJSONStorage(() => localStorage),
            // Sincroniza el store entre pestañas cuando localStorage cambia
            onRehydrateStorage: () => (state) => {
                if (typeof window !== 'undefined') {
                    window.addEventListener('storage', (e) => {
                        if (e.key === 'movie-storage' && e.newValue) {
                            const parsed = JSON.parse(e.newValue);
                            useMovieStore.setState({ peliculas: parsed.state.peliculas });
                        }
                    });
                }
            },
        }
    )
);