import { useEffect, useState, type FormEvent } from "react";
import { Header } from "../../components/Header"
import { Input } from "../../components/Input";
import { db } from "../../services/firebaseConection";
import {
    setDoc,
    doc,
    getDoc
} from "firebase/firestore";

export function Networks() {
    const [facebook, setFacebook] = useState("");
    const [instagram, setInstagram] = useState("");
    const [youtube, setYoutube] = useState("");

    useEffect(() => {
        function loadLinks(){
            const docRef = doc(db, "social", "link")
            getDoc(docRef)
            .then((snapshot) => {
                if(snapshot.data() !== undefined){
                    setFacebook(snapshot.data()?.facebook)
                    setInstagram(snapshot.data()?.instagram)
                    setYoutube(snapshot.data()?.youtube)
                }
            })
        }
        loadLinks();
    },[])
        

    function handleRegister(e: FormEvent){
        e.preventDefault();

        setDoc(doc(db, "social", "link"),{
            facebook: facebook,
            instagram: instagram,
            youtube: youtube
        })
        .then(() => {
            console.log("CADASTRADO COM SUCESSO!");
        })
        .catch((error) => {
            console.log("ERRO AO SALVAR" + error);
            
        })
        setFacebook("")
        setInstagram("")
        setYoutube("")
    }

    return(
        <div className="flex flex-col items-center min-h-screen pb-7 px-2">
            <Header/>
            <h2 className="text-white text-2xl font-medium mt-8 mb-4">Minhas redes sociais</h2>

            <form onSubmit={handleRegister} className="flex flex-col max-w-xl w-full">
                <label className="text-white font-medium mt-2 mb-2">Link do facebook</label>
                <Input
                type="url"
                placeholder="digite a url do facebook.."
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                />
                
                <label className="text-white font-medium mt-2 mb-2">Link do instagram</label>
                <Input
                type="url"
                placeholder="digite a url do instagram.."
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                />
                
                <label className="text-white font-medium mt-2 mb-2">Link do youtube</label>
                <Input
                type="url"
                placeholder="digite a url do youtube.."
                value={youtube}
                onChange={(e) => setYoutube(e.target.value)}
                />

                <button
                    type="submit"
                    className="text-white font-medium bg-blue-600 h-9 rounded-md flex justify-center items-center hover:opacity-50"
                >
                Salvar Links
                </button>
            </form>
        </div>
    );
}