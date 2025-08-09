
const Hero = () => {
  return (
    <section className='min-h-screen bg-gray-900 text-white flex items-center'>
      <div className="mx-auto max-w-7xl px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Kiri Teks */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Temukan <span className="text-cyan-400">Talenta terbaik</span>
                </h1>
            <p className="mt-4 text-gray-300 max-w-lg">
                Posting Lowongan Kerja anda hari ini dan 
                dapatkan kandidat berkualitas hanya dalam hitungan hari. mudah, cepat dan efisien
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <button className="bg-cyan-400 hover:bg-cyan-300 text-black font-semibold px-6 py-3 rounded-lg">
                Post a job
              </button>
              <button className="border border-gray-700 bg-gray-800/70 hover:bg-gray-800 px-6 py-3 rounded-lg font-semibold text-gray-200 transition">
                    Browse Talent 
              </button>
            </div>
          </div>

        {/* kanan - gambar */}
        <div>
            <img src="20944135-removebg-preview.png" alt="gambar" />
        </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
