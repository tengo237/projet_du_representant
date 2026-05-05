import { PiFlowerTulip } from "react-icons/pi";
import { useLocation, useNavigate } from "react-router-dom";
import Id from "../assets/id.jpg";
import { FaCamera } from 'react-icons/fa'
import { GiBackwardTime} from 'react-icons/gi'
import { IoLocationOutline} from 'react-icons/io5'
import { FaBell} from 'react-icons/fa'
import { LuSquareMenu} from 'react-icons/lu'

function App() {
    const location = useLocation();
    const navigate = useNavigate();

    const elements = [
        {
            logo:<LuSquareMenu/>,
            path: "/dashboard",
            title: "Vue d'ensemble",
        },
        {
            logo:<FaCamera/>,
            path: "/diagnostic",
            title: "Diagnostic",
        },
        {
            logo:< GiBackwardTime/>,
            path: "/historique",
            title: "Historique",
        },
        {
            logo:<IoLocationOutline/>,
            path: "/parcelles",
            title: "Mes parcelles",
        },
        {
            logo:<FaBell/>,
            path: "/alerts",
            title: "Alertes",
        },
    ];

    return (
        <div className="">
            <div className="h-screen w-[25vw] p-6 flex flex-col justify-between ">

                <div>
                    <div className="flex gap-5 items-center">
                        <PiFlowerTulip className="text-green-500 h-10 w-10" />
                        <div>
                            <p className="text-xl font-bold">AgroScan</p>
                            <p className="text-green-500">Cacao</p>
                        </div>
                    </div>

                    <hr className="mt-4 text-gray-300" />

                    <div className="mt-4 flex flex-col gap-2">
                        {elements.map((element, index) => (
                            <button
                                key={index}
                                onClick={() => navigate(element.path)}
                                className={`flex items-center gap-3 px-4 py-2 rounded-xl w-full text-left
                ${location.pathname === element.path
                                        ? "text-green-500 font-semibold"
                                        : "text-gray-700 hover:bg-green-500 hover:text-white"
                                    }`}
                            >
                                <span className="text-black">
                                    {element.logo}
                                </span>
                                {element.title}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <img src={Id} alt="profil" className="rounded-full w-10 h-10 object-cover" />
                    <div>
                        <p className="text-sm font-medium">Jean-Pierre Nkoulou</p>
                        <p className="text-gray-500 text-xs">Agriculteur</p>
                    </div>
                </div>

            </div>



            
        </div>



    );
}

export default App;