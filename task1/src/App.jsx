
function App() {
  return (
    <div className="min-h-screen bg-[#172554] flex items-center justify-center px-4">

      <div className="text-center">

        {/* Profile Avatar */}
        <div className="w-28 h-28 bg-yellow-600 rounded-full flex items-center justify-center mx-auto">
          <h1 className="text-4xl text-white font-bold">
            A
          </h1>
        </div>

        {/* Name */}
        <h1 className="text-3xl text-white font-bold mt-4">
          AbithaJose
        </h1>

        {/* Role */}
        <h2 className="text-2xl text-blue-200 font-bold mt-5">
          Python Full Stack Developer
        </h2>

        {/* Description */}
        <p className="text-xl text-slate-300 mt-5">
          Learning React, Tailwind CSS and Python.
        </p>

        {/* Button */}
        <button className="bg-red-600 text-white text-xl font-bold px-6 py-4 rounded-2xl mt-3 hover:bg-blue-700 transition duration-300">
          Contact Me
        </button>

      </div>

    </div>
  )
}

export default App
