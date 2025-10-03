export default function Jumbotron() {
  return (
    <section className="relative bg-[url('https://i.pinimg.com/736x/8d/b4/43/8db443897a166e330b2f513820cb2d79.jpg')] bg-center bg-cover">
      
     
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <div className="relative px-4 mx-auto max-w-screen-xl text-center py-24 lg:py-56">
        <h1 className="mb-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wider leading-snug text-yellow-400 drop-shadow-[2px_2px_0_#000] rotate-[-1deg]">
          Kelontong Buah Iblis
        </h1>
        <p className="mb-10 text-lg lg:text-xl font-bold text-gray-200 drop-shadow-[1px_1px_0_#000] italic -rotate-[0.5deg] sm:px-16 lg:px-48">
          Temukan semua Devil Fruits favoritmu di toko kelontong online kami! Dari Paramecia, Zoan, hingga Logia – semua lengkap, aman, dan siap menambah kekuatan super-mu.
        </p>

        <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0 gap-4">
          <a
            href="#"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-bold text-white rounded-lg bg-gradient-to-r from-red-600 to-yellow-500 hover:from-yellow-500 hover:to-red-600 transform hover:-rotate-1 hover:scale-105 shadow-[4px_4px_0_#000] transition duration-300"
          >
            Mulai Belanja
            <svg
              className="w-4 h-4 ms-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M1 5h12m0 0L9 1m4 4L9 9"
              />
            </svg>
          </a>
          <a
            href="#"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-bold text-yellow-400 rounded-lg border-2 border-yellow-400 hover:bg-yellow-400 hover:text-gray-900 transform hover:rotate-1 hover:scale-105 shadow-[3px_3px_0_#000] transition duration-300"
          >
            Pelajari Lebih Lanjut
          </a>
        </div>
      </div>
    </section>
  );
}
