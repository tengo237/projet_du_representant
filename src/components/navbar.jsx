import Id from "../assets/id.jpg";

function App() {
    return (
        <div className="w-[75vw] p-8 ">
            <div className="flex justify-between items-center w-full">

                {/* LEFT */}
                <div>
                    <p className="text-xl font-bold">Vue d'ensemble</p>
                    <p className="text-gray-600 text-sm">
                        Bonjour Jean-Pierre, voici l'état de vos parcelles
                    </p>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-10">

                    <p className="text-sm text-gray-600 whitespace-nowrap">
                        vendredi 1 mai
                    </p>

                    <div className="flex items-center gap-3">
                        <img
                            src={Id}
                            alt="profil"
                            className="rounded-full w-10 h-10 object-cover"
                        />
                        <div>
                            <p className="text-sm font-medium">Jean-Pierre Nkoulou</p>
                            <p className="text-gray-500 text-xs">Agriculteur</p>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default App;