'use client';

import { useCounterStore } from '@/store/counterStore';


export default function ContadorPage() {
    const count = useCounterStore((state) => state.count);
    const increment = useCounterStore((state) => state.increment);
    const decrement = useCounterStore((state) => state.decrement);
    const reset = useCounterStore((state) => state.reset);

    return (<div  className='flex flex-col min-h-screen justify-center items-center bg-slate-800 '>

        <div className='text-5xl bg-slate-700 p-10 rounded-4xl'>{count}</div>

        <div className='flex flex-row gap-3 mt-4'>
            <button className="rounded-3xl px-8 py-2 bg-slate-700/50 hover:bg-sky-600 transition-colors "
                        onClick={decrement}>
                            Decrementar
            </button>
            <button className="rounded-3xl px-8 py-2 bg-slate-700/50 hover:bg-sky-600 transition-colors "
                        onClick={increment}>
                            Incrementar
            </button>
            <button className="rounded-3xl px-8 py-2 bg-slate-700/50 hover:bg-sky-600 transition-colors "
                        onClick={reset}>
                            Reset
            </button>
            
        </div>
        <div></div>
        <div></div>

    </div>);
}