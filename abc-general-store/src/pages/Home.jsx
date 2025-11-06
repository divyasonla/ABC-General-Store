import Hero from "../components/Hero";
import Category from "../components/Category";
import Featured from "../components/Featured";

const Home = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      <Hero />
      <section className="max-w-7xl mx-auto px-4 py-10">
        <Category />
      </section>
      <section className="max-w-7xl mx-auto px-4 py-10">
        <Featured />
      </section>

      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-8 text-gray-800">
            Why Choose ABC General Store?
          </h1>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h2 className="text-orange-500 font-semibold text-lg mb-2">
                Fast Delivery
              </h2>
              <p className="text-sm text-gray-600">
                Get your essentials delivered quickly and safely, right to your doorstep.
              </p>
            </div>
            <div>
              <h2 className="text-orange-500 font-semibold text-lg mb-2">
                Best Prices
              </h2>
              <p className="text-sm text-gray-600">
                We offer competitive prices on a wide range of high-quality products.
              </p>
            </div>
            <div>
              <h2 className="text-orange-500 font-semibold text-lg mb-2">
                Wide Selection
              </h2>
              <p className="text-sm text-gray-600">
                Explore groceries, home care, personal items, and more – all in one place.
              </p>
            </div>
            <div>
              <h2 className="text-orange-500 font-semibold text-lg mb-2">
                Trusted Service
              </h2>
              <p className="text-sm text-gray-600">
                Thousands of customers trust us for reliability and excellent support.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
