import Tarbar from '../components/tarbar'
import Navbar from '../components/navbar.jsx'

import {
  FaPlus,
  FaLocationDot,
  FaCamera,
  FaPen
} from "react-icons/fa6";

function App() {

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <Tarbar />

      {/* MAIN */}
      <div className="flex flex-col w-full">

        {/* NAVBAR */}
        <Navbar />

        {/* CONTENT */}
        <div className="bg-[#f6f6f4] flex-1 p-6 overflow-y-auto">

          <div className="grid grid-cols-12 gap-5">

            {/* LEFT */}
            <div className="col-span-4">

              <h2 className="text-[22px] font-bold text-[#222] mb-5">
                Mes Parcelles (4)
              </h2>

              {/* PARCELLE NORD */}
              <div className="bg-white border-2 border-[#6bd08a] rounded-[18px] p-5 shadow-sm mb-5">


                {/* AUTRES PARCELLES */}
                <div className="mt-5 space-y-3">

                  {/* EST */}
                  <div className="border rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Parcelle Est</p>
                      <p className="text-sm text-gray-500">2.8 ha · 224 arbres</p>
                    </div>

                    <div className="text-right">
                      <span className="bg-red-100 text-red-500 px-2 py-1 rounded text-xs font-semibold">
                        Critique
                      </span>
                      <p className="text-red-500 font-bold">35%</p>
                      <p className="text-xs text-gray-400">22 avr.</p>
                    </div>
                  </div>

                  {/* SUD */}
                  <div className="border rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Parcelle Sud</p>
                      <p className="text-sm text-gray-500">4.2 ha · 336 arbres</p>
                    </div>

                    <div className="text-right">
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-semibold">
                        Sain
                      </span>
                      <p className="text-green-600 font-bold">88%</p>
                      <p className="text-xs text-gray-400">20 avr.</p>
                    </div>
                  </div>

                  {/* OUEST */}
                  <div className="border rounded-xl p-3 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Parcelle Ouest</p>
                      <p className="text-sm text-gray-500">2 ha · 160 arbres</p>
                    </div>

                    <div className="text-right">
                      <span className="bg-orange-100 text-orange-500 px-2 py-1 rounded text-xs font-semibold">
                        Attention
                      </span>
                      <p className="text-orange-500 font-bold">65%</p>
                      <p className="text-xs text-gray-400">18 avr.</p>
                    </div>
                  </div>

                </div>

              </div>

              {/* ADD */}
              <button className="w-full h-[90px] border-2 border-dashed border-[#a6d9b7] text-[#48be72] rounded-[18px] flex items-center justify-center gap-3 text-[20px] font-semibold">
                <FaPlus />
                Ajouter une parcelle
              </button>

            </div>

            {/* RIGHT */}
            <div className="col-span-8">

              {/* MAP */}
              <div className="bg-white rounded-[20px] p-5 shadow-sm">

                <div className="flex justify-between mb-5">
                  <h2 className="text-[24px] font-bold">
                    Carte des Parcelles
                  </h2>

                  <div className="flex gap-5 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      Sain
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                      Attention
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      Critique
                    </div>
                  </div>
                </div>

                {/* MAP IMAGE */}
                <div className="text-center rounded-xl shadow-lg h-[380px] p-5 bg-amber-100/30">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.9857401439335!2d11.55529587478644!3d3.8131598961606845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bdac4e998717f%3A0xe68aa93952495cc3!2sIAI%20Cameroun%20(Centre%20d'Excelence%20Technologique%20Paul%20Biya)!5e0!3m2!1sfr!2scm!4v1770300802453!5m2!1sfr!2scm"
                    className="w-full h-[300px] rounded-xl border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  ></iframe>

                </div>

              </div>

              {/* DETAILS */}
              <div className="bg-white rounded-[20px] p-5 mt-5 shadow-sm">

                <div className="flex justify-between items-center">

                  <div>
                    <h2 className="text-[22px] font-bold">
                      Parcelle Nord — Détails
                    </h2>

                    <p className="text-[#7b7b7b] text-sm mt-1">
                      3.5 ha · 280 arbres
                    </p>
                  </div>

                  <div className="flex gap-2">

                    <button className="bg-[#eefbf3] text-green-500 px-4 py-1.5 rounded-lg flex items-center gap-2 text-sm">
                      <FaCamera className="text-sm" />
                      Diagnostiquer
                    </button>

                    <button className="border px-4 py-1.5 rounded-lg flex items-center gap-2 text-gray-600 text-sm">
                      <FaPen className="text-sm" />
                      Modifier
                    </button>

                  </div>

                </div>

                <h3 className="mt-5 mb-3 text-gray-500 font-semibold text-sm">
                  Diagnostics sur cette parcelle
                </h3>

                {/* ITEM 1 */}
                <div className="bg-[#fafafa] p-3 rounded-lg flex justify-between items-center mb-3">

                  <div className="flex gap-3 items-center">
                    <img
                      src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
                      className="w-12 h-12 rounded-lg object-cover"
                    />

                    <div>
                      <h4 className="font-semibold text-sm">
                        Pourriture Brune
                      </h4>
                      <p className="text-gray-500 text-xs">
                        24/04/2026 · 94% confiance
                      </p>
                    </div>
                  </div>

                  <span className="text-orange-500 font-semibold text-sm">
                    Élevé
                  </span>

                </div>

                {/* ITEM 2 */}
                <div className="bg-[#fafafa] p-3 rounded-lg flex justify-between items-center">

                  <div className="flex gap-3 items-center">
                    <img
                      src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
                      className="w-12 h-12 rounded-lg object-cover"
                    />

                    <div>
                      <h4 className="font-semibold text-sm">
                        Balai de Sorcière
                      </h4>
                      <p className="text-gray-500 text-xs">
                        15/04/2026 · 96% confiance
                      </p>
                    </div>
                  </div>

                  <span className="text-orange-500 font-semibold text-sm">
                    Élevé
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;