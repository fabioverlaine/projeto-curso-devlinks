import { Link, useNavigate } from "react-router-dom";
import { Input } from '../../components/Input';
import { useState, type FormEvent } from "react";

import { auth } from '../../services/firebaseConection';
import { signInWithEmailAndPassword } from 'firebase/auth';

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if(email === '' || password === ''){
            alert('Preencha todos os campos!')
            return;
        }
        //chamando firestone fazer conexão..
        signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            // console.log('LOGADO COM SUCESSO!');
            navigate("/admin", {replace: true});
        })
        .catch((error) => {
            console.log('ERRO AO FAZER LOGIN:');
            console.log(error);
        })
        setEmail('');
        setPassword('');
    }

    return(
        <div className="w-full h-screen flex items-center justify-center flex-col ">
            <Link to="/">
                <h1 className="text-white mt-11 mb-7 font-bold text-5xl">Code_
                <span className="bg-linear-to-r from-yellow-500 to-orange-600 bg-clip-text text-transparent">FVdev</span></h1>
            </Link>
            <form onSubmit={handleSubmit} className="w-full max-w-xl flex flex-col px-2">
                <Input
                    placeholder="Digite seu email..."
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                    placeholder="******"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="submit"
                    className="bg-blue-500 h-9 border-0 rounded text-xl font-medium text-white">
                    Acessar
                </button>
            </form>
        </div>
    );
}