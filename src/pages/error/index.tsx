



import { Link } from 'react-router-dom';

export function ErrorPage(){
    return(
        <div className='w-full min-h-screen flex-col flex justify-center items-center'>
            <h1 className='text-white text-5xl font-medium'>Error 404</h1>
            <h2 className=' text-red-500 text-2xl mb-4'>Página não encontrada</h2>
            <Link to="/" className='bg-blue-600 text-white py-1 px-4 rounded-md'>
                Voltar Home
            </Link>
        </div>
    )
}