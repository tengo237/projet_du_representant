import Tarbar from '../components/tarbar'
import Navbar from '../components/navbar.jsx'
import Fruit from '../assets/fruit1.jpg'
import { IoLocationOutline } from 'react-icons/io5'
import { FaSearch, FaCheckCircle, FaExclamationCircle, FaInfoCircle } from 'react-icons/fa'

function App() {

    const Element = [
        {
            id: 1,
            img: Fruit,
            title: 'Pourriture Brune',
            description: 'Phytophthora megakarya',
            parcelle: 'Parcelle Nord',
            confiance: 94,
            urgence: 'Élevé',
            statut: 'Traité',
            date: '24 avr. 2026'
        },
        {
            id: 2,
            img: Fruit,
            title: 'Swollen Shoot',
            description: 'CSSV',
            parcelle: 'Parcelle Est',
            confiance: 87,
            urgence: 'Critique',
            statut: 'Urgent',
            date: '22 avr. 2026'
        },
        {
            id: 3,
            img: Fruit,
            title: 'Carence en Magnésium',
            description: '',
            parcelle: 'Parcelle Sud',
            confiance: 91,
            urgence: 'Faible',
            statut: 'Résolu',
            date: '20 avr. 2026'
        },
        {
            id: 4,
            img: Fruit,
            title: 'Anthracnose',
            description: 'Colletotrichum gloeosporioides',
            parcelle: 'Parcelle Ouest',
            confiance: 89,
            urgence: 'Modéré',
            statut: 'Traité',
            date: '18 avr. 2026'
        },
    ];

    return (
        <div className="flex h-screen">

            <Tarbar />

            <div className="flex flex-col w-full">

                <Navbar />

                <div className="bg-[#f7f8f5] flex-1 p-5 overflow-y-auto">

                    {/* TOP BAR (RESTORED + BUTTONS) */}
                    <div className="bg-white rounded-2xl px-4 py-3 flex justify-between items-center mb-5">

                        {/* SEARCH */}
                        <div className="relative w-1/2">
                            <FaSearch className="absolute left-3 top-3 text-gray-400" />
                            <input
                                placeholder="Rechercher une maladie ou parcelle..."
                                className="w-full h-10 border rounded-xl pl-10 text-sm outline-none"
                            />
                        </div>

                        {/* FILTER BUTTONS (RESTORED) */}
                        <div className="flex gap-2">
                            {["Tous", "Critique", "Élevé", "Modéré", "Faible"].map((f, i) => (
                                <button
                                    key={i}
                                    className={`px-3 py-1.5 rounded-lg text-sm
                                    ${f === "Tous"
                                            ? "bg-green-500 text-white"
                                            : "bg-gray-100 text-gray-600"
                                        }`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>

                    </div>

                    <p className="text-sm text-gray-500 mb-4">
                        {Element.length} diagnostics trouvés
                    </p>

                    {/* TABLE */}
                    <div className="bg-white rounded-2xl overflow-hidden">

                        {/* HEADER */}
                        <div className="grid grid-cols-7 gap-4 font-semibold text-gray-600  px-4 py-3 text-sm">
                            <p>Photo</p>
                            <p>Maladie</p>
                            <p>Parcelle</p>
                            <p>Confiance</p>
                            <p>Urgence</p>
                            <p>Statut</p>
                            <p>Date</p>
                        </div>

                        {/* BODY */}
                        {Element.map((element) => (

                            <div
                                key={element.id}
                                className="grid grid-cols-7 gap-4 items-center px-4 py-3 "
                            >

                                {/* PHOTO */}
                                <img
                                    src={element.img}
                                    className="w-15 h-15 rounded-xl object-cover"
                                />

                                {/* MALADIE */}
                                <div>
                                    <p className="font-medium">{element.title}</p>
                                    <p className="text-xs italic text-gray-500">
                                        {element.description}
                                    </p>
                                </div>

                                {/* PARCELLE */}
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                    <IoLocationOutline className="text-green-500" />
                                    {element.parcelle}
                                </div>

                                {/* CONFIANCE */}
                                <div className="flex items-center gap-2">
                                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-green-500"
                                            style={{ width: `${element.confiance}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-green-600">
                                        {element.confiance}%
                                    </span>
                                </div>

                                {/* URGENCE (BADGE) */}
                                <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium w-fit
                                    ${
                                        element.urgence === "Critique"
                                            ? "bg-red-100 text-red-600"
                                            : element.urgence === "Élevé"
                                            ? "bg-orange-100 text-orange-600"
                                            : element.urgence === "Modéré"
                                            ? "bg-yellow-100 text-yellow-700"
                                            : "bg-green-100 text-green-600"
                                    }`}
                                >
                                    {element.urgence}
                                </span>

                                {/* STATUT + ICONES */}
                                <span
                                    className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium w-fit
                                    ${
                                        element.statut === "Urgent"
                                            ? "bg-red-100 text-red-600"
                                            : element.statut === "Traité"
                                            ? "bg-green-100 text-green-600"
                                            : "bg-blue-100 text-blue-600"
                                    }`}
                                >
                                    {element.statut === "Urgent" && <FaExclamationCircle />}
                                    {element.statut === "Traité" && <FaCheckCircle />}
                                    {element.statut === "Résolu" && <FaInfoCircle />}
                                    {element.statut}
                                </span>

                                {/* DATE */}
                                <p className="text-sm text-gray-500">
                                    {element.date}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default App;