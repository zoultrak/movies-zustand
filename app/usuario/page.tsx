'use client';

import { useUserStore } from '@/store/userStore';
import { User, Shield, Briefcase, Factory, CheckCircle, XCircle } from 'lucide-react';

export default function UsuarioPage() {
    const user = useUserStore((state) => state.user);
    const updateNombre = useUserStore((state) => state.updateNombre);
    const updateRol = useUserStore((state) => state.updateRol);
    const updateEstado = useUserStore((state) => state.updateEstado);
    const resetUser = useUserStore((state) => state.resetUser);

    return (
        <div  className='flex flex-row min-h-screen justify-center items-center gap-5  bg-slate-800 '>
                
                <div  className='bg-blue-950/50 rounded-2xl mx-3 p-5 flex flex-col w-50 space-y-2 gap-4'>
                    
                    <div className='text-3xl text-center'>{user.nombre}</div>
                    <div  className='w-full flex flex-row justify-between'>{user.rol} 
                        { user.rol =='admin' ? <User/> : ''  }   
                        { user.rol =='ventas' ? <Briefcase/> : ''  }   
                        { user.rol =='producción' ? <Factory/> : ''  }   
                        </div>
                    <div  className=' flex flex-row  justify-between'>{user.estado}
                        { user.estado =='activo' ? <CheckCircle/> : ''  }   
                        { user.estado =='inactivo' ? <XCircle/> : ''  }   

                    </div>
                </div>

                <div className='bg-blue-950/50 rounded-2xl mx-3 p-5'>
                    <form className='flex flex-col gap-4'>
                        <div >
                            <label >Nombre</label>   
                            <input  id='name'  type='text' value={user.nombre} 
                            onChange={(e) => updateNombre(e.target.value)}
                            className=' w-full bg-slate-800 border-amber-400 border p-3 rounded-2xl'
                            ></input>
                        </div>

                        <div >
                            <label >Rol</label>   
                            <select
                                value={user.rol}
                                onChange={(e) => updateRol(e.target.value as any)}
                                className="w-full bg-slate-800 border-amber-400 border p-3 rounded-2xl"
                            >
                                <option value="admin">Administrador</option>
                                <option value="ventas">Ventas</option>
                                <option value="producción">Producción</option>
                            </select>

                        </div>

                         <div >
                            <label >Estado</label>   
                            <select
                                value={user.estado}
                                onChange={(e) => updateEstado(e.target.value as any)}
                                className="w-full bg-slate-800 border-amber-400 border p-3 rounded-2xl"
                            >
                                <option value="activo">Activo</option>
                                <option value="inactivo">Inactivo</option>                                
                            </select>

                        </div>

                        <div>

                            <button  id='reset' 
                            onChange={(e) => resetUser()}
                            className=' w-full bg-slate-800 border-amber-400 border p-3 rounded-2xl'
                            >Reiniciar usuario </button>
                        </div>

                    </form>
                </div>


        </div>
    );
}

