const Hero = () => {
  return (
    <section className="relative">
      <img
        src="https://api.thesecretariat.in/the-secretariat-api/public//file/download-content-attachment?fileId=9428ca392cc44865a6555bde9f1922f0"
        alt="Store Banner"
        className="w-full h-[60vh] object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to ABC General Store
        </h1>
        <p className="text-lg max-w-xl">
          Your trusted online destination for everyday essentials and great deals.
        </p>
        <a
          href="/products"
          className="mt-6 bg-orange-500 hover:bg-orange-600 text-white py-2 px-6 rounded-lg font-medium transition"
        >
          Shop Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
