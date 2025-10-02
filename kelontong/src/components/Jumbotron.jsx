export default function Jumbotron() {
  return (
    <section className="relative bg-[url('https://i.pinimg.com/736x/8d/b4/43/8db443897a166e330b2f513820cb2d79.jpg')] bg-center bg-cover">
      
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative px-4 mx-auto max-w-screen-xl text-center py-24 lg:py-56">
        <h1 className="mb-6 text-4xl font-extrabold tracking-tight leading-snug text-white md:text-5xl lg:text-6xl drop-shadow-lg">
          Kelontong Buah Iblis
        </h1>
        <p className="mb-10 text-lg font-medium text-gray-300 lg:text-xl sm:px-16 lg:px-48 drop-shadow-md">
          Temukan semua Devil Fruits favoritmu di toko kelontong online kami! Dari Paramecia, Zoan, hingga Logia – semua lengkap, aman, dan siap menambah kekuatan super-mu.
        </p>
        <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0">
          <a
            href="#"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-semibold text-white rounded-lg bg-gray-800 hover:bg-gray-900 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 shadow-lg"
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
            className="inline-flex justify-center items-center py-3 px-6 text-base font-semibold text-white rounded-lg border border-white hover:bg-white hover:text-gray-900 transition duration-300 ease-in-out shadow-md"
          >
            Pelajari Lebih Lanjut
          </a>
        </div>
      </div>
    </section>
  );
}
