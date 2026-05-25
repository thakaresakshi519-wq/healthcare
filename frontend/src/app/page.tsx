import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Features Preview Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Comprehensive Care Ecosystem</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Everything you need for your healthcare journey, integrated into one secure platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "E-Health Records",
              desc: "Access your complete medical history, lab reports, and prescriptions securely anytime.",
              icon: "📁",
              color: "bg-blue-50 text-blue-600"
            },
            {
              title: "Instant Booking",
              desc: "Schedule appointments with specialists instantly without the wait times.",
              icon: "📅",
              color: "bg-emerald-50 text-emerald-600"
            },
            {
              title: "AI Triage",
              desc: "Initial health assessment powered by advanced diagnostic AI for quick guidance.",
              icon: "🤖",
              color: "bg-purple-50 text-purple-600"
            }
          ].map((feature, i) => (
            <div key={i} className="group p-8 rounded-[2rem] border border-slate-100 bg-white hover:shadow-2xl hover:shadow-sky-500/10 transition-all duration-500 hover:-translate-y-2">
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed uppercase tracking-wide text-xs font-semibold mb-4">Core Feature</p>
              <p className="text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <p className="text-4xl font-bold mb-2">99.9%</p>
            <p className="text-slate-400 text-sm">Uptime Reliability</p>
          </div>
          <div>
            <p className="text-4xl font-bold mb-2">50k+</p>
            <p className="text-slate-400 text-sm">Active Patients</p>
          </div>
          <div>
            <p className="text-4xl font-bold mb-2">1,500+</p>
            <p className="text-slate-400 text-sm">Certified Doctors</p>
          </div>
          <div>
            <p className="text-4xl font-bold mb-2">4.9/5</p>
            <p className="text-slate-400 text-sm">User Satisfaction</p>
          </div>
        </div>
      </section>
    </main>
  );
}
