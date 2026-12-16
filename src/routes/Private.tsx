


import { useEffect, useState, type ReactNode } from 'react';

import { auth } from '../services/firebaseConection';
import { onAuthStateChanged } from 'firebase/auth';
import { Navigate } from 'react-router-dom';


interface PrivateProps{
    children: ReactNode;
}

export function Private({ children }: PrivateProps): ReactNode {
    const [loading, setLoading] = useState(true);
    const [signed, setSigned] = useState(false);

    
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (user) => {
            if(user){
                const userData = {
                    uid: user?.uid,
                    email: user?.email
                }
                localStorage.setItem('@reactlinks', JSON.stringify(userData))
                setLoading(false);
                setSigned(true);

            }else{
                setLoading(false);
                setSigned(false);
            }
        })
        return () => {
            unsub();
        }

    }, [])
    //quando estiver carregando..
    if(loading){
        return <div></div>
    }
    //se naõ estiver logado..
    if(!signed){
        return <Navigate to="/login" />
    }
    return children;
}
/*
 OBS. SOBRE O unsub()
  Sobre isso: o Firebase tem uma particularidade, quando você usa onAuthStateChanged, ele retorna diretamente uma função que serve pra cancelar o listener. Por isso você vê o const unsub = onAuthStateChanged(...) e depois unsub() na limpeza (return () => unsub()).
*/