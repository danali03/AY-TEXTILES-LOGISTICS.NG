export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-black via-slate-950 to-black">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-8 py-24 lg:grid-cols-2">

        {/* Left Side */}

        <div>

          <p className="mb-4 text-yellow-500 font-semibold tracking-[6px] uppercase">
            Premium Fabric & Logistics
          </p>

          <h1 className="text-5xl font-extrabold leading-tight text-white lg:text-7xl">
            Luxury Fabrics
            <br />
            Delivered With
            <span className="text-yellow-500"> Trust.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            AY-TEXTILES-LOGISTICS.NG supplies premium-quality fabrics and
            provides reliable nationwide delivery services across Nigeria.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="rounded-xl bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:scale-105">
              Shop Fabrics
            </button>

            <button className="rounded-xl border border-yellow-500 px-8 py-4 font-semibold text-yellow-500 transition hover:bg-yellow-500 hover:text-black">
              Book Delivery
            </button>

          </div>

          {/* Statistics */}

          <div className="mt-16 grid grid-cols-3 gap-8">

            <div>
              <h2 className="text-3xl font-bold text-yellow-500">500+</h2>
              <p className="text-gray-400">Happy Customers</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-yellow-500">1000+</h2>
              <p className="text-gray-400">Orders Delivered</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-yellow-500">36 States</h2>
              <p className="text-gray-400">Nationwide Delivery</p>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <div className="flex h-[500px] w-[450px] items-center justify-center rounded-3xl border border-yellow-500/20 bg-slate-900 shadow-2xl">

            <span className="text-center text-8xl">
              🧵
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}