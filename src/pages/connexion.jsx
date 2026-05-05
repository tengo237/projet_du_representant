import { useNavigate } from 'react-router-dom'
import Connecter from '../assets/connecter.jpg'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import {FaGoogle} from 'react-icons/fa'

function App(){
    const navigate = useNavigate()
    const [show, setShow] = useState(false);

    return(
        <div className="flex justify-between">
                        <div className='relative'>
                            <div>
                                <img src={Connecter} alt="" className='w-[50vw] h-screen object-cover brightness-40' />
                            </div>
                            <div className='absolute top-150 left-15'>
                                <p className='text-white font-bold text-3xl'>Bienvenue sur AgroScan Cacao</p>
                                <p className='text-gray-300'>Connectez-vous pour accéder à votre tableau de bord et diagnostiquer les</p>
                                <p className='text-gray-300'>maladies de vos cacaoyers.</p>
                            </div>
                        </div>
        
                        <div className='bg-white  w-[40vw] rounded-2xl p-20 mr-20'>
        
                            <div className=''>
                                <p className='text-3xl font-bold p-4'>Connexion</p>
                                <p className='text-gray-400 text-lg p-2'>Entrez vos identifiants pour accéder à votre compte.</p>
        
                                <div className="flex items-center justify-center bg-gray-100  rounded-xl">
        
                                    <form className="bg-white rounded-2xl shadow-lg w-full ">
        
                                        <div className="mb-2">
                                            <label className="block font-bold mb-2">Adresse email</label>
                                            <input type="email" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="email@gmail.com" />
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
        
        
                                        <div className="flex items-center gap-2 p-4">
                                            <input type="checkbox" className="w-4 h-4 text-green-500 border-gray-300 rounded focus:ring-green-500" />
                                            <label className="text-gray-700 text-sm">Se souvenir de moi</label>
                                        </div>
        
                                        <button type="submit" className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition" onClick={()=>navigate('/dashboard')}>Créer mon compte </button>
                                        <p className='text-center mt-4'> Pas encore de compte ? <button className='text-green-500 cursor-pointer hover:underline' onClick={()=> navigate('/login')}>S'inscrire</button></p>

                                        <p className='text-center p-6'>Ou continuer avec</p>
                                        <div className='flex justify-center items-center p-6'>
                                            <button className='bg-white border rounded-lg px-6 py-2 flex items-center gap-4'><FaGoogle className='text-red-500'/>Google</button>
                                        </div>
                                        
                                    </form>
                                </div>
                            </div>
        
        
                        </div>
                    </div>
    )
}
export default App