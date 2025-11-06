const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              ABC General Store
            </h3>
            <p className="text-sm leading-relaxed">
              Your one-stop shop for everyday essentials. From groceries to
              home care, we deliver quality products right to your doorstep.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact Us
            </h3>
            <p className="text-sm">📍 123 Market Street, New Delhi, India</p>
            <p className="text-sm">📞 +91 98765 43210</p>
            <p className="text-sm">✉️ support@abcgeneralstore.com</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Follow Us
            </h3>
            <ul className="flex space-x-4">
              <li>
                <a
                  href="https://facebook.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  className="hover:text-pink-400 transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  className="hover:text-sky-400 transition-colors"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-700 my-6" />

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} ABC General Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
