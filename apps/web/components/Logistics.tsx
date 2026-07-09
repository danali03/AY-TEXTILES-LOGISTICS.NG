export default function Logistics() {

  const services = [
    "Door-to-Door Delivery",
    "Nationwide Shipping",
    "Bulk Distribution",
    "Order Tracking",
  ];

  return (
    <section className="bg-black py-24">

      <div className="mx-auto max-w-7xl px-8">

        <h2 className="mb-16 text-center text-5xl font-bold text-white">
          Logistics Services
        </h2>

        <div className="grid gap-8 md:grid-cols-2">

          {services.map((service) => (

            <div
              key={service}
              className="rounded-xl border border-yellow-500/20 bg-slate-900 p-8 transition hover:border-yellow-500"
            >
              <h3 className="text-2xl font-bold text-yellow-500">
                🚚 {service}
              </h3>

              <p className="mt-4 text-gray-400">
                Safe, reliable and affordable logistics services across Nigeria.
              </p>
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}