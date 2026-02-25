import { ImageWithFallback } from './figma/ImageWithFallback';

const portfolioItems = [
  {
    title: 'Sadiola Gold Mine',
    location: 'Mali',
    image: 'https://images.unsplash.com/photo-1654461339694-128902c5c075?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbmclMjBleGNhdmF0b3IlMjBvcGVuJTIwcGl0fGVufDF8fHx8MTc3MjAwOTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'A world-class producing gold mine with significant expansion potential.',
  },
  {
    title: 'Kurmuk Gold Project',
    location: 'Ethiopia',
    image: 'https://images.unsplash.com/photo-1759411354013-a4313f3ce7d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmRlcmdyb3VuZCUyMG1pbmluZyUyMG9wZXJhdGlvbiUyMHdvcmtlcnN8ZW58MXx8fHwxNzcyMDEyMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Advanced development project with near-term production opportunities.',
  },
  {
    title: 'Bonikro Gold Mine',
    location: 'Côte d\'Ivoire',
    image: 'https://images.unsplash.com/photo-1760568787655-247d67618f37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbmclMjB0cnVjayUyMGVxdWlwbWVudCUyMGNvbnN0cnVjdGlvbiUyMHNpdGV8ZW58MXx8fHwxNzcyMDEyMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Strategic asset with proven reserves and exploration upside.',
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2c4f5e] mb-4">
            OUR PORTFOLIO
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A diversified portfolio of high-quality assets across Africa with significant growth potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-[#5b9bb5] text-white px-3 py-1 text-sm font-medium rounded">
                  {item.location}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#2c4f5e] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
