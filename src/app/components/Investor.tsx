export function Investor() {
  return (
    <section id="investor" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2c4f5e] mb-4">
            INVESTOR CENTER
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Key information and resources for current and prospective
            shareholders of IZIMBIWA MINING.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-[#2c4f5e] mb-3">
              Financial Reports
            </h3>
            <p className="text-gray-600 mb-4">
              Access annual reports, quarterly results, and other financial
              disclosures.
            </p>
            <a
              href="#"
              className="text-[#5b9bb5] font-medium hover:underline"
            >
              View financials
            </a>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-[#2c4f5e] mb-3">
              Stock Information
            </h3>
            <p className="text-gray-600 mb-4">
              Stay up to date with our latest trading data and market
              performance.
            </p>
            <a
              href="#"
              className="text-[#5b9bb5] font-medium hover:underline"
            >
              View stock details
            </a>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-[#2c4f5e] mb-3">
              Governance
            </h3>
            <p className="text-gray-600 mb-4">
              Learn more about our board, policies, and corporate governance
              practices.
            </p>
            <a
              href="#"
              className="text-[#5b9bb5] font-medium hover:underline"
            >
              View governance
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

