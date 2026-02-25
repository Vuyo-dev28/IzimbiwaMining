export function Newsroom() {
  return (
    <section id="newsroom" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2c4f5e] mb-4">
            NEWSROOM
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Latest updates, announcements, and insights from IZIMBIWA MINING.
          </p>
        </div>

        <div className="space-y-6">
          <article className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <p className="text-sm text-gray-500 mb-2">Press Release • Coming soon</p>
            <h3 className="text-2xl font-semibold text-[#2c4f5e] mb-3">
              Recent company announcements will appear here.
            </h3>
            <p className="text-gray-600">
              This section will host press releases, operational updates, and other
              material news items relevant to investors and stakeholders.
            </p>
          </article>

          <article className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <p className="text-sm text-gray-500 mb-2">Media • Coming soon</p>
            <h3 className="text-2xl font-semibold text-[#2c4f5e] mb-3">
              Media coverage and insights.
            </h3>
            <p className="text-gray-600">
              Summaries of media appearances, interviews, and thought leadership
              pieces related to IZIMBIWA MINING.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

