import { create } from 'zustand';

type Rol = 'admin' | 'ventas' | 'producción';
type Estado = 'activo' | 'inactivo';

interface User {
    nombre: string;
    rol: Rol;
    estado: Estado;
}

interface UserState {
    user: User;
    updateUser: (data: Partial<User>) => void;
    updateNombre: (nombre: string) => void;
    updateRol: (rol: Rol) => void;
    updateEstado: (estado: Estado) => void;
    resetUser: () => void;
}

const initialUser: User = {
    nombre: 'Usuario prueba',
    rol: 'ventas',
    estado: 'activo',
};

export const useUserStore = create<UserState>((set) => ({
    user: initialUser,
    updateUser: (data) =>
        set((state) => ({
            user: { ...state.user, ...data },
        })),
    updateNombre: (nombre) =>
        set((state) => ({
            user: { ...state.user, nombre },
        })),
    updateRol: (rol) =>
        set((state) => ({
            user: { ...state.user, rol },
        })),
    updateEstado: (estado) =>
        set((state) => ({
            user: { ...state.user, estado },
        })),
    resetUser: () => set({ user: initialUser }),
}));

