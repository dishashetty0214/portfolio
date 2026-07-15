const Stats = () => {
  const stats = [
    { value: "3+", label: "Projects" },
    { value: "8.7", label: "CGPA" },
    { value: "2+", label: "AI Apps" },
    { value: "2026", label: "Graduate" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">

      <div className="grid md:grid-cols-4 gap-6">

        {stats.map((item) => (
          <div
            key={item.label}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 text-center hover:border-cyan-400 transition"
          >
            <h3 className="text-4xl font-bold text-cyan-400">
              {item.value}
            </h3>

            <p className="text-gray-400 mt-2">
              {item.label}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
};

export default Stats;