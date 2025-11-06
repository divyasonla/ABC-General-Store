const About = () => {
  return (
    <div className="bg-gray-50 text-gray-800">
      <section className="max-w-6xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">
          About ABC General Store
        </h1>
        <p className="text-lg leading-relaxed text-gray-600">
          ABC General Store is your trusted neighborhood marketplace bringing
          high-quality groceries, home essentials, and personal care products
          straight to your doorstep. Our mission is to make shopping simple,
          affordable, and enjoyable for every customer.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-2 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-semibold mb-4 text-orange-500">
            Our Story
          </h2>
          <p className="text-gray-600 mb-4">
            Founded in 2020, ABC General Store began as a small family-run
            business with a simple goal: to provide quality daily essentials at
            fair prices. Over time, our dedication to customer satisfaction and
            service excellence helped us grow into a full-fledged e-commerce
            platform.
          </p>
          <p className="text-gray-600">
            Today, we proudly serve thousands of customers with an extensive
            range of groceries, personal care, and household products — all
            delivered with speed, safety, and care.
          </p>
        </div>
        <div>
          <img
            src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JvY2VyeSUyMHN0b3JlfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000"
            alt="Our Store"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold text-gray-900 mb-10">
            Our Mission & Values
          </h2>
          <div className="grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1 gap-8">
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-orange-500 mb-2">
                Customer First
              </h3>
              <p className="text-gray-600 text-sm">
                We value our customers and strive to make every shopping
                experience smooth, enjoyable, and reliable.
              </p>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-orange-500 mb-2">
                Quality Products
              </h3>
              <p className="text-gray-600 text-sm">
                We handpick the best brands and products to ensure premium
                quality at affordable prices.
              </p>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-orange-500 mb-2">
                Community Driven
              </h3>
              <p className="text-gray-600 text-sm">
                We believe in giving back and supporting our local communities
                through sustainable practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 text-center">
        <h2 className="text-3xl font-semibold text-gray-900 mb-6">
          Meet Our Team
        </h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          Behind every successful store is a passionate team dedicated to
          excellence. Get to know the people who make ABC General Store what it
          is today.
        </p>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-8">
          {[
            {
              name: "Divya Sharma",
              role: "Founder & CEO",
              img: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
            },
            {
              name: "Ravi Kumar",
              role: "Operations Manager",
              img: "https://cdn-icons-png.flaticon.com/512/4140/4140037.png",
            },
            {
              name: "Neha Patel",
              role: "Marketing Head",
              img: "https://cdn-icons-png.flaticon.com/512/4140/4140061.png",
            },
            {
              name: "Karan Singh",
              role: "Customer Support Lead",
              img: "https://cdn-icons-png.flaticon.com/512/4140/4140071.png",
            },
          ].map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-800">
                {member.name}
              </h3>
              <p className="text-sm text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
