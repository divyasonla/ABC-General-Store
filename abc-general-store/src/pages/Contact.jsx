const Contact = () => {
  return (
    <div className="bg-gray-50 py-12 px-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">Get in Touch</h1>
        <p className="text-gray-600">
          Have a question, feedback, or business inquiry? We’d love to hear from you!
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 md:grid-cols-1 gap-10">
        <div className="bg-white shadow-md rounded-xl p-8">
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Subject"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="Message"
              placeholder="Your Message"
              rows="5"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="flex flex-col justify-center space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Contact Information</h2>
            <p className="text-gray-600">
              We’re always happy to assist you with your orders, product queries, or feedback.
            </p>
          </div>
          <div>
            <p className="text-gray-700">
              📍 123 Market Street, New Delhi, India
            </p>
            <p className="text-gray-700">📞 +91 98765 43210</p>
            <p className="text-gray-700">✉️ support@abcgeneralstore.com</p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-md">
            <iframe
              title="Store Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.70092876493!2d77.06889924345813!3d28.52758201182934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2d61f1d3fbb%3A0x9b2df7b7e6ffb5a9!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1705759447065!5m2!1sen!2sin"
              width="100%"
              height="250"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
