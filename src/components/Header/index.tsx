


import { BiLogOut } from "react-icons/bi";
import { Link } from "react-router-dom";
import { auth } from "../../services/firebaseConection";
import { signOut } from "firebase/auth"; //desconect user

export function Header() {

    async function handleLogout() {
       await signOut(auth);
    }

    return(
        <header className="w-full max-w-2xl mt-4 px-1">
            <nav className="flex items-center justify-between w-full h-12 px-2 bg-white rounded-md">
                <div className="flex gap-4 font-medium">
                    <Link to="/" className="hover:opacity-25">
                        Home
                    </Link>

                    <Link to="/admin" className="hover:opacity-25">
                        Links
                    </Link>
                    
                    <Link to="/admin/social" className="hover:opacity-25">
                        Redes Sociais
                    </Link>
                </div>
                <button onClick={handleLogout} className="cursor-pointer">
                    <BiLogOut size={28} color="#db2629"/>
                </button>
            </nav>
        </header>
    )
}