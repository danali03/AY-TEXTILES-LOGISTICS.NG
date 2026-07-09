export default function Features() {
  const features = [
    {
      title: "Premium Fabrics",
      description:
        "Luxury lace, senator materials, cotton, Atampa and more sourced from trusted manufacturers.",
      icon: "🧵",
    },
    {
      title: "Fast Delivery",
      description:
        "Reliable nationwide logistics with safe and timely delivery.",
      icon: "🚚",
    },
    {
      title: "Quality Guaranteed",
      description:
        "Every product is inspected before delivery to ensure customer satisfaction.",
      icon: "⭐",
    },
  ];

  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-8">

        <h2 className="mb-4 text-center text-5xl font-bold text-white">
          Why Choose <span className="text-yellow-500">AY TEXTILES</span>
        </h2>

        <p className="mx-auto mb-16 max-w-2xl text-center text-gray-400">
          We combine premium fabrics with trusted logistics to provide an
          exceptional customer experience.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-yellow-500"
            >
              <div className="mb-5 text-5xl">{feature.icon}</div>

              <h3 className="mb-3 text-2xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="leading-7 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}