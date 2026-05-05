import Login from '../assets/login.jpg'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from 'react-router-dom'
import { Link } from "react-router-dom";


function App() {
    const navigate = useNavigate()
    const [show, setShow] = useState(false);
    return (
        <>

            <div className="flex justify-between">
                <div className='relative'>
                    <div>
                        <img src={Login} alt="" className='w-[50vw] h-screen object-cover brightness-40' />
                    </div>
                    <div className='absolute top-150 left-15'>
                        <p className='text-white font-bold text-3xl'>Rejoignez la Communauté</p>
                        <p className='text-gray-300'>Créez votre compte gratuit et commencez à protéger vos cacaoyers dès</p>
                        <p className='text-gray-300'>aujourd'hui.</p>
                    </div>
                </div>

                <div className='bg-white  w-[40vw] rounded-2xl p-15 mr-20'>

                    <div className=''>
                        <p className='text-3xl font-bold'>Créer un compte</p>
                        <p className='text-gray-600 text-lg'>Remplissez le formulaire ci-dessous pour rejoindre</p>
                        <p className='text-gray-600 text-sm mb-6'>AgroScan Cacao.</p>

                        <div className="flex items-center justify-center bg-gray-100  rounded-xl">

                            <form className="bg-white rounded-2xl shadow-lg w-full ">

                                <div className="mb-2">
                                    <label className="block  mb-2 font-bold">Nom Complet</label>
                                    <input type="text" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Votre nom" />
                                </div>

                                <div className="mb-2">
                                    <label className="block font-bold mb-2">Adresse email</label>
                                    <input type="email" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="email@gmail.com" />
                                </div>

                                <div className="mb-2">
                                    <label className="block font-bold mb-2">Numero de telephone</label>
                                    <input type="text" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="+237" />
                                </div>

                                <div className="mb-2">
                                    <label className="block font-bold mb-2">Mot de passe</label>
                                    <div className="relative">
                                        <input type={show ? "text" : "password"} placeholder="********" className="w-full px-4 py-2 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-green-500" />
                                        <span onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500">
                                            {show ? <FaEyeSlash /> : <FaEye />}
                                        </span>
                                    </div>
                                </div>

                                <div className="mb-2">
                                    <label className="block font-bold mb-2">Confirmation Mot de passe</label>

                                    <div className="relative">
                                        <input type={show ? "text" : "password"} placeholder="********" className="w-full px-4 py-2 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-green-500" />
                                        <span onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500">
                                            {show ? <FaEyeSlash /> : <FaEye />}
                                        </span>
                                    </div>
                                </div>


                                <div className="flex items-center gap-2 p-4">
                                    <input type="checkbox" className="w-4 h-4 text-green-500 border-gray-300 rounded focus:ring-green-500" />
                                    <label className="text-gray-700 text-sm">J'accepte les
                                        <span className="text-green-500 cursor-pointer hover:underline">
                                            conditions d'utilisation
                                        </span> et la
                                        <span className="text-green-500 cursor-pointer hover:underline">
                                            politique de confidentialité
                                        </span>
                                    </label>
                                </div>

                                <button type="submit" className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition" onClick={()=>navigate('/dashboard')}>Créer mon compte </button>
                                <p className='text-center mt-4'> Déjà un compte ?{" "}<button className='text-green-500 cursor-pointer hover:underline' onClick={()=> navigate('/connexion')}>Se connecter</button>
                                </p>

                            </form>
                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}
export default App 