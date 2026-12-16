import { useEffect, useState, type FormEvent } from "react";
import { Header } from "../../components/Header";
import { Input } from "../../components/Input";
import { FiTrash } from "react-icons/fi"

import { db } from '../../services/firebaseConection';

import {
    addDoc, //adiciona documento
    collection,
    onSnapshot,
    query, //busca personalizada ou ordenação
    orderBy,
    doc,
    deleteDoc
} from 'firebase/firestore';


interface LinksProps{
    id: string;
    name: string;
    url: string;
    bg: string;
    color: string
}

export function Admin() {
    const [nameInput, setNameInput] = useState('');
    const [urlInput, setUrlInput] = useState('');
    const [textColorInput, setTextColorInput] = useState('#f1f1f1');
    const [backgroundColorInput, setBackgroundInput] = useState('#121212');

    const [links, setLinks] = useState<LinksProps[]>([])

    useEffect(() => {
        const linksRef = collection(db, "links")
        const queryRef = query(linksRef, orderBy("created", "asc"));

        const unsub = onSnapshot(queryRef, (snapshot) => {
            const lista = [] as LinksProps[];
            snapshot.forEach((doc) => {
                lista.push({
                    id: doc.id,
                    name: doc.data().name,
                    url: doc.data().url,
                    bg: doc.data().bg,
                    color: doc.data().color
                })
            })
            setLinks(lista);   
        })
        return() => {
            unsub(); 
        }

    }, [])

    function handleRegister(e: FormEvent){
        e.preventDefault();
        
        if(nameInput === "" || urlInput === ""){
            alert('Preencha todos os campos!')
            return;
        }
        addDoc(collection(db, "links"),{
            name: nameInput,
            url: urlInput,
            bg: backgroundColorInput,
            color: textColorInput,
            created: new Date()
        })
        .then(() => {
            setNameInput("");
            setUrlInput("");
            console.log('CADSATRADO COM SUCESSO!');
        })
        .catch((error) => {
            console.log('ERRO AO CADASTRAR NO BANCO DADOS' + error);
        })
    }

    async function handleDeleteLink(id: string){
        const docRef = doc(db, "links", id)
        await deleteDoc(docRef)
    }

    return(
        <div className="flex items-center flex-col min-h-screen pb-7 px-2">
            <Header/>

            <form onSubmit={handleRegister} className="flex flex-col w-full max-w-xl mt-8 mb-3">
               <label className="text-white mb-2 font-medium">Nome do Link</label> 
                <Input
                    placeholder="Digite o nome do Link..."
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                />   
               
               <label className="text-white mb-2 font-medium">URL do Link</label> 
                <Input
                    type="url"
                    placeholder="Digite o nome do Link..."
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                />

                <section className="flex my-4 gap-5">
                    <div className="flex gap-2">
                        <label className="text-white mb-2 font-medium">Fundo do Link</label> 
                        <input
                            type="color"
                            value={textColorInput}
                            onChange={(e) => setTextColorInput(e.target.value)}
                            className="cursor-pointer"
                        />
                    </div>
                    
                    <div className="flex gap-2">
                        <label className="text-white mb-2 font-medium">Cor do Link</label> 
                        <input
                            type="color"
                            value={backgroundColorInput}
                            onChange={(e) => setBackgroundInput(e.target.value)}
                            className="cursor-pointer"
                        />
                    </div>
                </section>

                {nameInput !== '' && (
                <div className="flex flex-col items-center justify-center mb-7 p-1 border-gray-100/25 border rounded">
                <label className="text-white mb-2 font-medium">Veja como está ficando:</label>
                <article
                    className="w-11/12 max-w-lg flex flex-col items-center justify-between bg-zinc-900 rounded px-1 py-3"
                    style={{marginTop: 8, marginBottom: 8, background: backgroundColorInput}}
                >
                    <p style={{color: textColorInput}}>{nameInput}</p>
                </article>
                </div>
                )}
                <button type="submit" className="mb-7 bg-blue-600 text-white font-medium h-9 rounded-md gap-4 flex items-center justify-center cursor-pointer hover:opacity-55">
                    Cadastrar
                </button>
            </form>
            
            <h2 className="font-bold text-white mb-4 text-2xl ">
               Meus Links 
            </h2>

            {links.map((link) => (
                <article
                key={link.id}
                className="flex items-center justify-between w-11/12 max-w-xl rounded-md py-3 px-2 mb-2 select-none"
                style={{backgroundColor : link.bg, color: link.color}}
            >
                <p>{link.name}</p>
                <div>
                   <button
                   onClick={() => handleDeleteLink(link.id)} 
                   className="border border-dashed p-1 bg-neutral-900 ">
                        <FiTrash size={18} color="#fff"/>
                   </button> 
                </div>
            </article>
            ))}  
        </div>
    );
}