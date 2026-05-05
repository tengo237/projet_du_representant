import Tarbar from '../components/tarbar'
import Navbar from '../components/navbar.jsx'

function App() {

    const notifications = [
        {
            id: 1,
            title: "Alerte Critique - Swollen Shoot",
            message: "Virus détecté sur Parcelle Est.",
            location: "Parcelle Est",
            date: "22 avr., 14:15",
            type: "critique"
        },
        {
            id: 2,
            title: "Risque Élevé - Pourriture Brune",
            message: "Conditions météo favorables.",
            location: "Toutes les parcelles",
            date: "23 avr., 08:00",
            type: "warning"
        },
        {
            id: 3,
            title: "Traitement Efficace",
            message: "Score amélioré de 65% à 88%.",
            location: "Parcelle Sud",
            date: "21 avr., 10:30",
            type: "info"
        },
        {
            id: 4,
            title: "Inspection Recommandée",
            message: "Non inspectée depuis 8 jours.",
            location: "Parcelle Ouest",
            date: "20 avr., 09:00",
            type: "warning"
        }
    ];

    return (
        <div className="flex h-screen">

            {/* SIDEBAR */}
            <Tarbar />

            {/* MAIN */}
            <div className="flex flex-col w-full">

                {/* NAVBAR */}
                <Navbar />

                {/* CONTENT AREA */}
                <div className='bg-[#f7f8f5] h-screen'>
                    <div className="h-[70vh] w-[75%]  p-6 overflow-y-auto">

                    {/* HEADER */}
                    <div className="flex items-center justify-between mb-4 ">

                        <div className="flex gap-4">
                            <button className="px-2 py-1 text-sm bg-green-500 text-white rounded-lg">
                                Toutes
                            </button>

                            <button className="px-2 py-1 text-sm bg-white border rounded-lg text-gray-600 hover:text-green-500">
                                Non lues (2)
                            </button>

                            <button className="px-2 py-1 text-sm bg-white border rounded-lg text-gray-600 hover:text-green-500">
                                Critiques
                            </button>
                        </div>

                        <button className="text-green-500 text-sm hover:underline">
                            Tout marquer comme lu
                        </button>

                    </div>

                    {/* LIST */}
                    <div className="space-y-2">

                        {notifications.map((item) => (
                            <div
                                key={item.id}
                                className={`bg-white rounded-xl shadow-sm px-4 py-3 flex justify-between items-center
                                ${item.type === "critique" && "border border-red-200"}
                                ${item.type === "warning" && "border border-yellow-200"}
                                `}
                            >

                                {/* LEFT */}
                                <div className="flex gap-3 items-center">

                                    <div className={`w-9 h-9 rounded-md flex items-center justify-center
                                        ${item.type === "critique" && "bg-red-50"}
                                        ${item.type === "warning" && "bg-yellow-50"}
                                        ${item.type === "info" && "bg-sky-50"}
                                    `}>
                                        {item.type === "critique" && <span className="text-red-500 font-bold">!</span>}
                                        {item.type === "warning" && <span>⚠️</span>}
                                        {item.type === "info" && <span>ⓘ</span>}
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold">{item.title}</p>
                                        <p className="text-xs text-gray-500">{item.message}</p>

                                        <div className="text-[11px] text-gray-400 flex gap-2 mt-1">
                                            <span>{item.location}</span>
                                            <span>•</span>
                                            <span>{item.date}</span>
                                        </div>
                                    </div>

                                </div>

                                {/* RIGHT */}
                                <span className={`text-xs px-2 py-0.5 rounded-full
                                    ${item.type === "critique" && "bg-red-50 text-red-500"}
                                    ${item.type === "warning" && "bg-yellow-50 text-yellow-600"}
                                    ${item.type === "info" && "bg-sky-50 text-sky-600"}
                                `}>
                                    {item.type}
                                </span>

                            </div>
                        ))}

                    </div>

                </div>
                </div>
                

            </div>

        </div>
    )
}

export default App