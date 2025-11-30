export default function Testimonials() {
  const data = [
    {
      name: "Amit Sharma",
      review:
        "This product has transformed our workflow completely. Highly recommended!",
    },
    {
      name: "Priya Verma",
      review:
        "Beautiful UI, smooth performance and excellent scalability. Love it!",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12  text-black">
          Testimonials
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {data.map((t) => (
            <div
              key={t.name}
              className="p-6 bg-white border rounded-lg shadow-sm"
            >
              <p className="text-gray-700 mb-4">“{t.review}”</p>
              <h4 className="font-semibold text-black">– {t.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
