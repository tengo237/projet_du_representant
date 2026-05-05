

function App() {
    const Element = [
        {
            title: 'Produit',
            exemple1: 'Fonctionnalités',
            exemple2: 'Comment ça marche',
            exemple3: 'Tarifs',
            exemple4: 'Démo',
        },

        {
            title: 'Ressources',
            exemple1: 'Documentation',
            exemple2: 'Blog',
            exemple3: 'Support',
            exemple4: 'FAQ',
        },

        {
            title: 'Entreprise',
            exemple1: 'À propos',
            exemple2: 'Contact',
            exemple3: 'Carrières',
            exemple4: 'Partenaires',
        },
    ]

    return (
        <div className="bg-amber-100/30 p-8">
            <div className="flex gap-5 justify-evenly p-10">
                <div>
                    <h1 className="font-bold">AgroScan Cacao</h1>
                    <p className="text-gray-500">La technologie au service de l'agriculture <br /> camerounaise. Protégeons ensemble nos <br /> cacaoyers pour un avenir plus vert.</p>
                </div>
                <div className="flex gap-50 ">
                    {
                        Element.map((element) => {
                            return (
                                <div className="">
                                    <h3 className="font-bold">{element.title}</h3>
                                    <p className="text-gray-500">{element.exemple1}</p>
                                    <p className="text-gray-500">{element.exemple2}</p>
                                    <p className="text-gray-500">{element.exemple3}</p>
                                    <p className="text-gray-500">{element.exemple4}</p>
                                </div>
                            )
                        })
                    }
                </div>

            </div>
            <div class="w-full h-px bg-gray-300"></div>

            <div className="flex justify-between p-8">
                <div>
                    <p className="text-gray-500">© 2026 AgroScan Cacao. Tous droits réservés.</p>
                </div>
                <div className="grid grid-cols-3 gap-5">
                    <p className="text-gray-500 hover:text-green-500 cursor-pointer">Confidentialité</p>
                    <p className="text-gray-500 hover:text-green-500 cursor-pointer">Conditions</p>
                    <p className="text-gray-500 hover:text-green-500 cursor-pointer">Cookies</p>
                </div>
            </div>
        </div>
    )
}
export default App