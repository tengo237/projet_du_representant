import Tarbar from '../components/tarbar'
import Navbar from '../components/navbar.jsx'

import {
  FiCamera,
  FiSun,
  FiTarget,
  FiImage,
} from "react-icons/fi";

import {
  HiOutlineLightBulb,
} from "react-icons/hi";

import {
  GiChemicalDrop,
  GiLeafSwirl,
} from "react-icons/gi";

function App() {

    const conseils = [
  {
    id: 1,
    icon: <FiSun size={16} />,
    text: "Photographiez en pleine lumière naturelle",
  },
  {
    id: 2,
    icon: <FiTarget size={16} />,
    text: "Cadrez la zone malade en gros plan",
  },
  {
    id: 3,
    icon: <FiImage size={16} />,
    text: "Évitez les photos floues ou surexposées",
  },
  {
    id: 4,
    icon: <GiLeafSwirl size={16} />,
    text: "Incluez feuilles ET fruits si possible",
  },
];

const maladies = [
  "Pourriture Brune",
  "Swollen Shoot",
  "Anthracnose",
  "Balai de Sorcière",
  "Carence Magnésium",
  "Mirides",
  "Moniliose",
  "Chancre",
];

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <Tarbar />

      {/* MAIN */}
      <div className="flex flex-col w-full">

        {/* NAVBAR */}
        <Navbar />

        {/* CONTENT */}
        <div className="bg-[#f6f8f5] flex-1 px-8 py-6 overflow-y-auto">

          {/* STEPS */}
          <div className="flex items-center gap-5 mb-8">

            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-[#35c46b] text-white text-sm font-semibold flex items-center justify-center">
                1
              </div>
              <span className="text-[14px] font-medium">Photo</span>
            </div>

            <div className="w-12 h-[1px] bg-[#d9ddd7]"></div>

            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-[#f1f3ef] text-[#8a9099] text-sm font-semibold flex items-center justify-center">
                2
              </div>
              <span className="text-[14px] text-[#8a9099] font-medium">
                Analyse
              </span>
            </div>

            <div className="w-12 h-[1px] bg-[#d9ddd7]"></div>

            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-[#f1f3ef] text-[#8a9099] text-sm font-semibold flex items-center justify-center">
                3
              </div>
              <span className="text-[14px] text-[#8a9099] font-medium">
                Résultat
              </span>
            </div>

          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-[1.05fr_1fr] gap-6 max-w-[1120px]">

            {/* LEFT */}
            <div className="bg-white border border-[#edf0ea] rounded-3xl p-6">

              <h2 className="text-[28px] font-semibold">
                Télécharger une Photo
              </h2>

              <p className="text-[15px] text-[#7b8087] mt-3">
                Photographiez les feuilles ou fruits suspects
              </p>

              {/* UPLOAD BOX */}
              <div className="mt-6 border border-dashed border-[#7ad29d] rounded-3xl h-[300px] flex flex-col items-center justify-center text-center">

                <div className="w-14 h-14 rounded-2xl bg-[#f0fbf4] flex items-center justify-center mb-5">
                  <FiCamera size={28} className="text-[#4fc57d]" />
                </div>

                <h3 className="text-[24px] font-semibold">
                  Glissez votre photo ici
                </h3>

                <p className="text-[15px] text-[#7b8087] mt-2">
                  ou cliquez pour sélectionner
                </p>

                <p className="text-[13px] text-[#a0a5ab] mt-5">
                  JPG, PNG, WEBP · Max 10 MB
                </p>

              </div>

              {/* SELECT */}
              <div className="mt-5">
                <label className="text-[14px] font-medium block mb-2">
                  Parcelle concernée
                </label>

                <select className="w-full h-14 px-4 rounded-2xl border text-[15px]">
                  <option>Parcelle Nord</option>
                  <option>Parcelle Sud</option>
                  <option>Parcelle Est</option>
                  <option>Parcelle Ouest</option>
                </select>
              </div>

              {/* BUTTON */}
              <button className="mt-5 w-full h-14 rounded-2xl bg-[#9fe0b6] text-white font-semibold flex items-center justify-center gap-3">
                <GiChemicalDrop size={20} />
                Analyser avec l'IA
              </button>

            </div>

            {/* RIGHT */}
            <div className="space-y-5">

              {/* CONSEILS */}
              <div className="bg-white border border-[#edf0ea] rounded-3xl p-6">

                <div className="flex items-center gap-3 mb-6">
                  <HiOutlineLightBulb size={20} className="text-[#4fc57d]" />
                  <h3 className="text-[22px] font-semibold">
                    Conseils
                  </h3>
                </div>

                <div className="space-y-5">
                  {conseils.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 text-[#5f6368]">
                      <span className="text-[#4fc57d]">{item.icon}</span>
                      <p className="text-[15px]">{item.text}</p>
                    </div>
                  ))}
                </div>

              </div>

              {/* MALADIES */}
              <div className="bg-white border border-[#edf0ea] rounded-3xl p-6">

                <h3 className="text-[22px] font-semibold mb-5">
                  Maladies Détectables
                </h3>

                <div className="flex flex-wrap gap-4">
                  {maladies.map((item, i) => (
                    <span key={i} className="text-[#4fc57d] text-[14px] font-medium">
                      {item}
                    </span>
                  ))}
                </div>

              </div>

              {/* DEMO */}
              <button className="w-full h-14 rounded-2xl border border-[#bfe7cb] text-[#4fc57d] font-semibold flex items-center justify-center gap-3 bg-[#f9fdf9]">
                <FiCamera size={18} />
                Utiliser une photo de démonstration
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;