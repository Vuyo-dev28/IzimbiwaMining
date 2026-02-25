import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <h2 className="text-4xl font-bold text-[#2c4f5e] mb-8">
              ABOUT IZIMBIWA MINING
            </h2>
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                IZIMBIWA MINING Corporation (TSX: AAUC, NYSE: AAUC) is an international 
                gold mining company with a diversified portfolio of long-life assets 
                that have significant near-term growth upside. These assets, which 
                include both producing and development stage properties, are 
                located in African jurisdictions supportive of mining, including Mali, 
                Côte d'Ivoire and Ethiopia.
              </p>
              <p>
                The company's strategy centres on achieving substantial production 
                growth at lower costs which is expected to deliver a compounded 
                improvement in profitability and free cash flow. This will be 
                underpinned by a focus on driving expansion and optimization at 
                existing mines, developing synergies across existing operations and 
                new projects, secured through accretive M&A, and the progression of 
                exploration.
              </p>
            </div>
          </div>
          <div className="mt-12 lg:mt-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1697281679321-a9ce55ce0a8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2x0ZW4lMjBnb2xkJTIwbWV0YWwlMjBwb3VyaW5nJTIwaW5kdXN0cmlhbHxlbnwxfHx8fDE3NzIwMTIyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Gold Production"
              className="rounded-lg shadow-xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}