export default function Pricing() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-10  text-black">Pricing</h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2  text-black">Free</h3>
            <p className="text-gray-600 mb-4">₹0 / month</p>
            <ul className="text-gray-600 mb-6 space-y-2">
              <li>✔ Basic features</li>
              <li>✔ Limited Support</li>
            </ul>
            <button className="px-6 py-3 bg-gray-800 text-white rounded-lg">
              Choose Plan
            </button>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2  text-black">Pro</h3>
            <p className="text-gray-600 mb-4">₹499 / month</p>
            <ul className="text-gray-600 mb-6 space-y-2">
              <li>✔ All features</li>
              <li>✔ Premium Support</li>
            </ul>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg">
              Choose Plan
            </button>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2  text-black">
              Enterprise
            </h3>
            <p className="text-gray-600 mb-4">₹1999 / month</p>
            <ul className="text-gray-600 mb-6 space-y-2">
              <li>✔ Custom Solutions</li>
              <li>✔ Dedicated Manager</li>
            </ul>
            <button className="px-6 py-3 bg-black text-white rounded-lg">
              Choose Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
