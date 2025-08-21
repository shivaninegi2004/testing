"use client";

export default function UberOnboardingSupport() {
  const points = [
    {
      title: "Fast Onboarding",
      desc: "Dedicated fleet managers guide you through a smooth start.",
    },
    {
      title: "Professional Training",
      desc: "Driver training aligned with Uber Black standards.",
    },
    {
      title: "24/7 Support",
      desc: "Round-the-clock operational assistance.",
    },
    {
      title: "App & Rider Help",
      desc: "Support for app usage, issue resolution, and payout tracking.",
    },
    {
      title: "In-Person & Call Support",
      desc: "Visit our offices or contact our support team anytime.",
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          We’re With You – Onboarding to Daily Rides
        </h2>

        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {points.slice(0, 3).map(({ icon: Icon, title, desc }, i) => (
              <div
                key={i}
                className="p-6 bg-gray-50 border rounded-2xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-center mb-4 text-blue-600"></div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center flex-wrap gap-6 mt-6">
            {points.slice(3).map(({ title, desc }, i) => (
              <div
                key={i}
                className="w-full sm:w-[48%] lg:w-[30%] p-6 bg-gray-50 border rounded-2xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-center mb-4 text-blue-600"></div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </>
      </div>
    </section>
  );
}
