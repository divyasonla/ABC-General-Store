import { Truck, ShoppingBag, Headphones, RefreshCcw, Gift, CreditCard } from "lucide-react";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Fast & Reliable Delivery",
      description:
        "We deliver your orders swiftly and safely right to your doorstep — no delays, no worries.",
      icon: <Truck className="text-orange-500 w-10 h-10 mb-3" />,
    },
    {
      id: 2,
      title: "Bulk & Custom Orders",
      description:
        "Need something special or in large quantities? We handle custom and wholesale orders efficiently.",
      icon: <ShoppingBag className="text-orange-500 w-10 h-10 mb-3" />,
    },
    {
      id: 3,
      title: "24/7 Customer Support",
      description:
        "Our support team is always available to assist you with queries, issues, or product guidance.",
      icon: <Headphones className="text-orange-500 w-10 h-10 mb-3" />,
    },
    {
      id: 4,
      title: "Easy Returns & Refunds",
      description:
        "Shop with confidence! We offer hassle-free returns and quick refunds on eligible purchases.",
      icon: <RefreshCcw className="text-orange-500 w-10 h-10 mb-3" />,
    },
    {
      id: 5,
      title: "Exclusive Offers & Discounts",
      description:
        "Enjoy regular deals, seasonal sales, and loyalty rewards on your favorite products.",
      icon: <Gift className="text-orange-500 w-10 h-10 mb-3" />,
    },
    {
      id: 6,
      title: "Secure Payment Options",
      description:
        "We support multiple payment methods with full encryption for your safety and convenience.",
      icon: <CreditCard className="text-orange-500 w-10 h-10 mb-3" />,
    },
  ];

  return (
    <div className="bg-gray-50 py-10 px-6">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">Our Services</h2>
        <p className="text-gray-600">
          At ABC General Store, we’re dedicated to making your shopping
          experience smooth, affordable, and enjoyable. Explore the services
          that make us stand out.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-8 max-w-6xl mx-auto">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 p-6 text-center"
          >
            <div className="flex justify-center">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm">{service.description}</p>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-16 flex flex-col md:flex-row justify-between items-center bg-blue-50 p-6 rounded-lg shadow">
        <div className="mb-4 md:mb-0">
          <h3 className="text-2xl font-bold text-gray-800">
            Need a Custom Service?
          </h3>
          <p className="text-gray-600 mt-2">
            Tell us what you need, and our team will design a perfect solution
            for your requirements.
          </p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default Services;
