import Accueil from '../assets/accueil.jpg'
import Nature from '../assets/nature.jpg'
import Profil from '../assets/profil.jpg'
import Profil2 from '../assets/profil2.jpg'
import Profil3 from '../assets/profil3.jpg'
import Profil4 from '../assets/profil4.jpg'
import Profil5 from '../assets/profil5.jpg'
import Button from '../components/button.jsx'
import Footer from '../components/footer.jsx'
import { FaArrowCircleRight } from 'react-icons/fa'
import { FaYoutube } from 'react-icons/fa'
import { FaCamera, FaBell, FaRegLightbulb } from 'react-icons/fa'
import { ImEarth } from 'react-icons/im'
import { SiSimpleanalytics } from 'react-icons/si'
import { FaLocationDot } from 'react-icons/fa6'
import { PiFlowerTulip } from 'react-icons/pi'
import { MdLibraryBooks } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'


function App() {
    const navigate = useNavigate()

    const Element = [
        {
            title: 'Plus de 2 500',
            description: 'Agriculteurs Actifs',
        },

        {
            title: 'Plus de 45 000',
            description: 'Diagnostics Réalisés',
        },

        {
            title: '95%',
            description: 'Précision de Diagnostic',
        },

        {
            title: '40%',
            description: 'Augmentation des rendus',
        },
    ]

    const Element1 = [
        {
            logo: < FaCamera />,
            title: 'Diagnostic par Photo',
            description: 'Prenez une photo de vos feuilles de cacao et obtenez un diagnostic instantané avec une précision de 95%. Notre IA reconnaît plus de 20 maladies différentes.',
        },

        {
            logo: < ImEarth />,
            title: 'Analyse Satellite',
            description: 'Surveillez la santé de vos parcelles grâce aux données satellite en temps réel. Détectez les stress hydriques et les zones à risque avant qu il ne soit trop tard.',
        },

        {
            logo: < SiSimpleanalytics />,
            title: 'Statistiques Avancées',
            description: 'Suivez l évolution de vos rendements, analysez les tendances saisonnières et prenez des décisions éclairées grâce à nos tableaux de bord interactifs.',
        },

        {
            logo: < FaBell />,
            title: 'Alertes en Temps Réel',
            description: 'Recevez des notifications instantanées lorsqu une maladie est détectée dans votre région ou sur vos parcelles. Anticipez les épidémies avant qu elles ne se propagent.',
        },

        {
            logo: < FaLocationDot />,
            title: 'Cartographie des Parcelles',
            description: 'Visualisez toutes vos parcelles sur une carte interactive. Identifiez les zones problématiques et planifiez vos interventions de manière optimale.',
        },

        {
            logo: < PiFlowerTulip />,
            title: 'Recommandations Personnalisées',
            description: 'Obtenez des conseils de traitement adaptés à chaque maladie détectée, avec des options biologiques et chimiques selon vos préférences de culture.',
        },
    ]


    const Element2 = [
        {
            logo: < FaCamera />,
            nom: 'ÉTAPE 01',
            title: 'Prenez une Photo',
            description: 'Utilisez votre smartphone pour photographier les feuilles ou fruits de cacao suspects. L application guide votre cadrage pour un diagnostic optimal.',
        },

        {
            logo: < FaRegLightbulb />,
            nom: 'ÉTAPE 02',
            title: 'Analyse IA Instantanée',
            description: 'Notre intelligence artificielle analyse l image en moins de 10 secondes et identifie la maladie avec une précision de 95%.',
        },

        {
            logo: < MdLibraryBooks />,
            nom: 'ÉTAPE 03',
            title: 'Recevez vos Recommandations',
            description: 'Obtenez un rapport complet avec le nom de la maladie, le niveau d urgence, et des recommandations de traitement personnalisées.',
        },
    ]


    const Element3 = [
        {
            title: '"AgroScan a sauvé ma récolte"',
            description: 'J ai détecté la pourriture brune sur mes cacaoyers trois semaines plus tôt que d habitude. Grâce aux recommandations de l application, j ai pu traiter mes plants à temps et sauver 80% de ma récolte.',
            img: Profil,
            nom: 'Jean-Pierre Nkoulou',
            postes: 'Agriculteur, Région du Centre',
        },

        {
            title: '"Un outil indispensable pour notre coopérative"',
            description: 'Nous gérons plus de 200 agriculteurs. AgroScan nous permet de suivre la santé de toutes les parcelles à distance et d intervenir rapidement quand c est nécessaire. Nos rendements ont augmenté de 35%.',
            img: Profil2,
            nom: 'Marie-Claire Essomba',
            postes: 'Coopérative Cacao Plus, Sud-Ouest',
        },

        {
            title: '"Simple à utiliser, même pour moi"',
            description: 'Je ne suis pas très à l aise avec la technologie, mais l application est tellement intuitive. Je prends une photo, j attends 10 secondes, et j ai mon diagnostic. C est magique !',
            img: Profil3,
            nom: 'Paul Biya Jr.',
            postes: 'Agriculteur, Région de l Ouest',
        },

        {
            title: '"La précision est impressionnante"',
            description: 'En tant qu agronome, j ai testé l application sur des échantillons connus. La précision de diagnostic dépasse 92%, ce qui est comparable à un expert humain. Un outil révolutionnaire pour l  agriculture africaine.',
            img: Profil3,
            nom: 'Agnes Mballa',
            postes: 'Agronome, IRAD Cameroun',
        },

        {
            title: '"Mes enfants m ont appris à l utiliser"',
            description: 'Au début, j étais sceptique. Mais mes enfants m ont montré comment ça marche. Maintenant, je ne peux plus m en passer. C est comme avoir un agronome dans ma poche.',
            img: Profil4,
            nom: 'Emmanuel Fouda',
            postes: 'Agriculteur, Région du Littoral',
        },

        {
            title: '"Empowerment féminin par la technologie"',
            description: 'Notre coopérative de femmes utilise AgroScan pour former nos membres à la détection précoce des maladies. Cela nous donne un avantage compétitif incroyable sur le marché.',
            img: Profil5,
            nom: 'Sarah Ngo',
            postes: 'Coopérative Femmes du Cacao, Est',
        },
    ]


    return (
        <>
            <div className="relative ">
                <img src={Accueil} alt="" className="w-full h-screen object-cover brightness-50" />
                <header className="fixed z-50 absolute top-0 left-0 w-full flex justify-between items-center p-6 text-white text-md font-bold cursor-pointer ">

                    <div>
                        <p className="font-bold">Cacao AgroScan</p>
                    </div>

                    <div className="flex gap-6">
                        <p className='hover:text-green-500'>Accueil</p>
                        <p className='hover:text-green-500'>Fonctionnalités</p>
                        <p className='hover:text-green-500'>Comment ça marche</p>
                        <p className='hover:text-green-500'>Témoignages</p>
                    </div>

                    <div className="flex gap-4">
                        <p className='hover:text-green-500' onClick={() => navigate('/connexion')} >Connexion</p>
                        <Button onClick={() => navigate('/login')} >S'inscrire</Button>
                    </div>

                </header>

                <div className="absolute mt-15 top-0 left-0 w-full  justify-between items-center p-6 text-white ">
                    <div className='gap-5'>
                        <p className='bg-white h-8 w-70 flex justify-center items-center rounded-2xl text-gray-700'>Utilisé par plus de 2 500 agriculteurs</p>
                    </div>
                    <div className='mt-8'>
                        <p className='text-7xl font-bold'>Protégez Vos <br /> Cacaoyers Avec <br /> <b className='text-green-500'>L'Intelligence <br /> Artificielle </b> </p>
                        <p className='mt-10'>Diagnostiquez les maladies en temps réel grâce à l'analyse <br /> par satellite et vision par ordinateur. Augmentez vos <br /> rendements de 40%.</p>
                    </div>

                    <div className='mt-8 flex gap-15'>
                        <Button>Commencer gratuit <FaArrowCircleRight className='mt-1 ml-3' /></Button>
                        <button className="px-6 py-2 rounded-full  backdrop-blur-md border border-white/30 text-white shadow-lg hover:bg-white/30 transition">  Voir la demo</button>
                    </div>

                    <div className='flex justify-between mt-8'>
                        {
                            Element.map((element) => {
                                return (
                                    <div className='px-18 py-4 bg-white/20 rounded-xl'>
                                        <p className='text-green-500 font-bold text-2xl'>{element.title}</p>
                                        <p className='text-white'>{element.description}</p>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>


            <div className='bg-amber-100/30 h-[970px]'>
                <div className='flex items-center justify-center '>
                    <div className='mt-20 text-center'>
                        <p className='text-md text-gray-700'>Fonctionnalités Intelligentes</p>
                        <p className='text-black font-bold text-3xl'>Technologie de Pointe </p>
                        <p className='text-black font-bold text-3xl'>Pour Vos Cultures</p>
                    </div>
                </div>


                <div className='mt-10 grid grid-cols-3 p-15 gap-10 '>
                    {
                        Element1.map((section) => {
                            return (
                                <div className='bg-white p-10 rounded-2xl hover:shadow-2xl  transition duration-300 hover:-translate-y-2 '>
                                    <p className='text-4xl text-green-500'>{section.logo}</p>
                                    <p className='text-2xl font-bold mt-5'>{section.title}</p>
                                    <p className='text-md text-gray-700'>{section.description}</p>
                                </div>
                            )
                        })
                    }
                </div>
            </div>


            <div className='mt-15 p-15 '>
                <div className='flex gap-20'>
                    <div>
                        <div className='border border-green-500 rounded-4xl p-1 w-3/8 flex items-center justify-center'><p>SIMPLE ET RAPIDE</p></div>
                        <img src={Nature} alt="" className='shadow-2xl rounded-3xl w-3/2 h-auto mt-5' />
                    </div>

                    <div>
                        <p className='text-5xl font-bold '>Diagnostiquez en</p>
                        <p className='text-5xl font-bold '>3 Étapes</p>
                        <p className='text-5xl font-bold text-green-500'>Simples</p>
                        <p className='text-md text-gray-500 mt-5 leading-relaxed'>Notre technologie rend le diagnostic des maladies du cacao <br /> accessible à tous. En quelques clics, obtenez des résultats <br /> professionnels sans besoin d'expertise technique.</p>


                        <div className='p-2'>
                            {
                                Element2.map((section2) => {
                                    return (
                                        <div className='flex'>
                                            <div>
                                                <p className='text-3xl p-4 text-green-500'>{section2.logo}</p>
                                            </div>
                                            <div className='p-3'>
                                                <p className='text-green-500'>{section2.nom}</p>
                                                <p className='text-xl font-bold'>{section2.title}</p>
                                                <p className='text-gray-500 text-md'>{section2.description}</p>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>

                    </div>
                </div>
            </div>


            <div className='bg-amber-100/30'>
                <div className='text-center p-20'>
                    <p className='text-gray-500 text-md'>CE QUE DISENT NOS AGRICULTEURS</p><br />
                    <p className='text-5xl font-bold'>Des Résultats Qui</p>
                    <p className='text-5xl font-bold'>Transforment Des Vies</p><br />
                    <p className='text-gray-500 text-md'>Rejoignez des milliers d'agriculteurs qui ont déjà transformé leur <br /> façon de cultiver le cacao.</p>
                </div>

                <div className=''>
                    <div className='grid grid-cols-3 gap-10 p-15'>
                        {
                            Element3.map((section3) => {
                                return (
                                    <div className='bg-white p-7 rounded-xl shadow-md hover:shadow-xl transition duration-300'>
                                        <div className="flex gap-1 text-yellow-400 text-2xl">★★★★★</div>
                                        <p className='text-xl font-bold p-2'>{section3.title}</p>
                                        <p className='text-gray-500 text-sm'>{section3.description}</p>
                                        <div className='flex p-4'>
                                            <div>
                                                <img src={section3.img} class="w-10 h-10 rounded-full object-cover" />
                                            </div>
                                            <div className='ml-2'>
                                                <p className='font-bold'>{section3.nom}</p>
                                                <p className='text-gray-500 text-sm'>{section3.postes}</p>
                                            </div>
                                        </div>

                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>


            <div className='p-10'>
                <div className="relative ">
                    <img src={Accueil} alt="" className="w-full h-[75vh] object-cover  rounded-xl shadow-md filter hue-rotate-[20deg] saturate-105" />
                    <div className="absolute mt-15 top-0 left-0 w-full  justify-between items-center p-6 text-white ">
                        <div className='mt-3'>
                            <p className='text-7xl font-bold text-white'>Rejoignez la Révolution <br />Agricole Numérique </p>
                            <p className='mt-10'>Ne laissez plus les maladies détruire vos récoltes. <br /> AgroScan Cacao vous donne les outils pour protéger <br /> vos cacaoyers et maximiser vos rendements.</p>
                        </div>

                        <div className='mt-8 flex gap-15'>
                            <Button>Commencer gratuit <FaArrowCircleRight className='mt-1 ml-3' /></Button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer/>
        </>
    )
}
export default App 