import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">
        <section className="mx-auto max-w-6xl px-6 py-20">

          <h1 className="mb-6 text-5xl font-bold text-yellow-500">
            About AY-TEXTILES-LOGISTICS.NG
          </h1>

          <p className="mb-8 text-lg leading-8 text-gray-300">
            AY-TEXTILES-LOGISTICS.NG is a premium fabric and logistics company
            based in Kano, Nigeria. We specialize in supplying luxury fabrics,
            including Swiss lace, senator materials, cotton, and other premium
            textiles for weddings, ceremonies, fashion designers, and everyday
            elegance.
          </p>

          <p className="mb-8 text-lg leading-8 text-gray-300">
            Beyond selling fabrics, we provide trusted delivery and logistics
            services, making it easy for customers to order quality products
            and have them delivered safely and quickly.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">

            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-6">
              <h2 className="mb-3 text-2xl font-semibold text-yellow-500">
                Our Mission
              </h2>

              <p className="text-gray-300">
                To provide premium fabrics and dependable logistics services
                while delivering exceptional customer satisfaction.
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-6">
              <h2 className="mb-3 text-2xl font-semibold text-yellow-500">
                Our Vision
              </h2>

              <p className="text-gray-300">
                To become one of Nigeria's most trusted online destinations
                for luxury fabrics and reliable delivery services.
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-500/20 bg-slate-900 p-6">
              <h2 className="mb-3 text-2xl font-semibold text-yellow-500">
                Our Values
              </h2>

              <p className="text-gray-300">
                Quality, Integrity, Customer Satisfaction, Innovation, and
                Reliable Delivery.
              </p>
            </div>

          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}