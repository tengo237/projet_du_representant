import Tarbar from '../components/tarbar.jsx'
import Navbar from '../components/navbar.jsx'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";
import { useState } from "react";
import { FaArrowCircleRight } from 'react-icons/fa'
import { HiOutlineLocationMarker } from "react-icons/hi";

function App() {

    const Element = [
        {
            icon: <FaArrowCircleRight />,
            title: 'Parcelles',
            chiffre: '4',
            description: '12.5 ha total',
        },
        {
            icon: <FaArrowCircleRight />,
            title: 'Diagnostics',
            chiffre: '5',
            description: 'Ce mois-ci',
        },
        {
            icon: <FaArrowCircleRight />,
            title: 'Alertes actives',
            chiffre: '2',
            description: 'Non lues',
        },
        {
            icon: <FaArrowCircleRight />,
            title: 'Santé moy.',
            chiffre: '65%',
            description: 'Toutes parcelles',
        },
    ]

    const dataLine = [
        { name: "Jan", value: 20 },
        { name: "Fév", value: 35 },
        { name: "Mar", value: 25 },
        { name: "Avr", value: 50 },
        { name: "Mai", value: 40 },
        { name: "Juin", value: 60 },
    ];

    const dataPie = [
        { name: "Pourriture Brune", value: 38 },
        { name: "Swollen Shoot", value: 22 },
        { name: "Anthracnose", value: 18 },
        { name: "Balai de Sorcière", value: 14 },
        { name: "Autres", value: 8 },
    ];

    const COLORS = [
        "#22c55e",
        "#f97316",
        "#eab308",
        "#3b82f6",
        "#9ca3af",
    ];

    const [activeIndex, setActiveIndex] = useState(0);
    const onPieEnter = (_, index) => setActiveIndex(index);

    const parcels = [
        { name: "Parcelle Nord", percent: 72, size: "3.5 ha · 280 arbres", color: "bg-yellow-400", text: "text-yellow-500" },
        { name: "Parcelle Est", percent: 35, size: "2.8 ha · 224 arbres", color: "bg-red-400", text: "text-red-400" },
        { name: "Parcelle Sud", percent: 88, size: "4.2 ha · 336 arbres", color: "bg-green-500", text: "text-green-500" },
        { name: "Parcelle Ouest", percent: 65, size: "2 ha · 160 arbres", color: "bg-yellow-400", text: "text-yellow-500" },
    ];

    const diagnostics = [
        {
            title: "Pourriture Brune",
            percent: 94,
            parcel: "Parcelle Nord",
            date: "24 avr.",
            image: "https://readdy.ai/api/search-image?query=cocoa%20pod%20with%20brown%20rot%20disease%20dark%20spots%20fungal%20infection%20close%20up%20macro%20photography%20on%20green%20leaf%20background&width=400&height=300&seq=20&orientation=landscape"
        },
        {
            title: "Swollen Shoot",
            percent: 87,
            parcel: "Parcelle Est",
            date: "22 avr.",
            image: "https://public.readdy.ai/ai/img_res/8685fbb91e431ae55efbeab8ec26335e.jpg"
        },
        {
            title: "Carence en Magnésium",
            percent: 91,
            parcel: "Parcelle Sud",
            date: "20 avr.",
            image: "https://public.readdy.ai/ai/img_res/5b36dfa56240d6966274a30690318238.jpg"
        },
        {
            title: "Anthracnose",
            percent: 89,
            parcel: "Parcelle Ouest",
            date: "18 avr.",
            image: "https://public.readdy.ai/ai/img_res/7eee9e43b48893456d8422f5e1ca3526.jpg"
        },
    ];

    return (
        <div className="flex h-screen overflow-hidden">

            {/* SIDEBAR */}
            <Tarbar />

            {/* MAIN */}
            <div className="flex flex-col w-full h-screen">

                {/* NAVBAR */}
                <Navbar />

                {/* CONTENT */}
                <div className="flex-1 overflow-y-auto bg-[#f7f8f5]">

                    {/* STATS */}
                    <div className="flex gap-4 px-6 mt-6">
                        {Element.map((element, index) => {
                            const colors = ["green", "blue", "orange", "red"];
                            const color = colors[index];

                            const styles = {
                                green: "text-green-500 border-green-500",
                                blue: "text-blue-500 border-blue-500",
                                orange: "text-orange-500 border-orange-500",
                                red: "text-red-500 border-red-500",
                            };

                            return (
                                <div key={index} className={`flex flex-1 bg-white shadow-md rounded-xl border-l-4 ${styles[color]} p-4`}>
                                    <div className={`text-2xl mr-4 ${styles[color]}`}>
                                        {element.icon}
                                    </div>

                                    <div>
                                        <p className='text-gray-500 text-sm'>{element.title}</p>
                                        <p className='text-xl font-bold'>{element.chiffre}</p>
                                        <p className='text-gray-500 text-sm'>{element.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* GRAPHS */}
                    <div className="flex gap-6 px-6 mt-8">

                        <div className="bg-white rounded-3xl p-5 w-[60%] shadow-sm">
                            <h2 className="font-semibold mb-4">Évolution des maladies</h2>

                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={dataLine}>
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={3} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="bg-white rounded-3xl p-5 w-[40%] shadow-sm">
                            <h2 className="font-semibold mb-4">Répartition des maladies</h2>

                            <ResponsiveContainer width="100%" height={260}>
                                <PieChart>
                                    <Pie
                                        data={dataPie}
                                        dataKey="value"
                                        innerRadius={60}
                                        outerRadius={90}
                                        activeIndex={activeIndex}
                                        activeOuterRadius={105}
                                        onMouseEnter={onPieEnter}
                                    >
                                        {dataPie.map((entry, index) => (
                                            <Cell key={index} fill={COLORS[index]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* PARCELLES + DIAGNOSTICS */}
                    <div className="grid grid-cols-12 gap-5 px-6 mt-10">

                        {/* PARCELLES */}
                        <div className="col-span-4 bg-white rounded-3xl p-5 shadow-sm">
                            <h2 className="font-semibold mb-6">Santé des Parcelles</h2>

                            <div className="space-y-6">
                                {parcels.map((p, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <HiOutlineLocationMarker className="text-green-500" />
                                                <div>
                                                    <p className="font-semibold text-sm">{p.name}</p>
                                                    <p className="text-xs text-gray-400">{p.size}</p>
                                                </div>
                                            </div>
                                            <span className={p.text}>{p.percent}%</span>
                                        </div>

                                        <div className="w-full h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
                                            <div className={`h-2 ${p.color}`} style={{ width: `${p.percent}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* DIAGNOSTICS AVEC IMAGES + BARRE VERTE */}
                        <div className="col-span-8 bg-white rounded-3xl p-5 shadow-sm">
                            <h2 className="font-semibold mb-6">Diagnostics récents</h2>

                            <div className="grid grid-cols-2 gap-4">
                                {diagnostics.map((d, i) => (
                                    <div key={i} className="p-4 bg-gray-50 rounded-xl">

                                        {/* IMAGE */}
                                        <img
                                            src={d.image}
                                            className="w-full h-28 object-cover rounded-lg mb-3"
                                        />

                                        <p className="font-semibold">{d.title}</p>

                                        <div className="flex justify-between text-sm text-gray-500 mt-1">
                                            <span>{d.parcel}</span>
                                            <span>{d.date}</span>
                                        </div>

                                        {/* BARRE VERTE */}
                                        <div className="flex items-center gap-2 mt-3">
                                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-2 bg-green-500"
                                                    style={{ width: `${d.percent}%` }}
                                                />
                                            </div>
                                            <span className="text-green-600 text-sm font-bold">
                                                {d.percent}%
                                            </span>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default App;