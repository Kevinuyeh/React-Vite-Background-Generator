import { useState } from "react";

const gradients = [
  "bg-gradient-to-r",
  "bg-gradient-to-l",
  "bg-gradient-to-t",
  "bg-gradient-to-b",
  "bg-gradient-to-bl",
  "bg-gradient-to-br",
  "bg-gradient-to-tr",
  "bg-gradient-to-tl",
]

const randomGradient = () => {
  const randomIndex = Math.floor(Math.random() * gradients.length);

  return gradients[randomIndex]
}

const randomColors = () => {
  const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "pink",
    "indigo",
    "teal",
    // "orange",
    // "cyan",
    // "emerald",
    // "lime",
    // "teal",
    // "amber",
    // "rose",
    // "violet",
    // "sky",
    // "fuchsia",
    // "slate",
    // "teal",
    // "stone",
    // "neutral",
    // "gray",
    // "zinc",
  ]

  const randomColorNumbers = [
   "100",
   "200",
   "300",
   "400",
   "500",
   "600",
   "700",
   "800",
   "900",
  ]

  const randomColor = colors[Math.floor(Math.random() * colors.length)]
    const randomNumber = randomColorNumbers[Math.floor(Math.random() * randomColorNumbers.length)]
return `${randomColor}-${randomNumber}`
}

function App() {
  const [bgClass, setBgClass] =useState("bg-white");
  const [modalVisible, setModalVisible] = useState(false);

  const handleClick = () => {
    const includeVia = Math.random() < 0.5;
    const gradient = randomGradient();
    const fromColor = `from-${randomColors()}`;
    const toColor = `to-${randomColors()}`;
    const viaColor = includeVia ? `via-${randomColors()}` : "";

    setBgClass(`${gradient} ${fromColor} ${viaColor}${toColor}`)
  }

  const copytoClipboard = () => {
    navigator.clipboard.writeText(bgClass);
    setModalVisible(true);
    setTimeout(() => setModalVisible(false), 2000)
  }
  return (
    <> 
   <div className={`min-h-screen w-full flex items-center justify-center ${bgClass}`}>
    <div className='font-mono  rounded-3xl flex flex-col items-center justify-center text-center space-y-7 md:space-y-10 py-8 px-12 md:py-16 border-2 shadow-xl mx-5 bg-white text-black'>
      <h1 className='text-4xl md:text-6xl text-black'>
        Background Generator
      </h1>

      <button onClick={handleClick} className='bg-black text-white p-2 md:p-3 font-semibold text-lg rounded-xl hover:opacity-80 transition-all duration-200'>Generate Random Background</button>

      <h3 className='p-3 border-2 rounded-xl text-lg md:text-xl font-semibold bg-gray-100 cursor-pointer' onClick={copytoClipboard}>{bgClass}</h3>
    </div>

   </div>

   {
    modalVisible && (
      <div className="fixed inset-0 flex items-end mb-32 justify-center">
          <div className="p-5 rounded-lg shadow-lg bg-black text-white">Copied to Clipboard</div>
      </div>
    )
   }
   </>
  )
}

export default App
