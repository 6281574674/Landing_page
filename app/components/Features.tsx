export default function Features() {
  const features = [
    {
      title: "Fast Performance",
      desc: "Optimized code and blazing fast load times.",
    },
    {
      title: "Secure by Default",
      desc: "Built with modern security practices.",
    },
    {
      title: "Scalable Architecture",
      desc: "Grows with your business needs effortlessly.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12  text-black">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 shadow-md rounded-lg border border-gray-100"
            >
              <h3 className="text-xl font-semibold mb-2  text-black">
                {f.title}
              </h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
