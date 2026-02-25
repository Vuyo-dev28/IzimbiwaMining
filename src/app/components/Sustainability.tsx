import { Leaf, Users, Heart, Shield } from 'lucide-react';

const initiatives = [
  {
    icon: Leaf,
    title: 'Environmental Stewardship',
    description: 'Committed to minimizing our environmental footprint through responsible mining practices and rehabilitation programs.',
  },
  {
    icon: Users,
    title: 'Community Development',
    description: 'Supporting local communities through education, infrastructure development, and employment opportunities.',
  },
  {
    icon: Heart,
    title: 'Health & Safety',
    description: 'Prioritizing the health and safety of our employees, contractors, and communities.',
  },
  {
    icon: Shield,
    title: 'Governance',
    description: 'Maintaining the highest standards of corporate governance, ethics, and transparency.',
  },
];

export function Sustainability() {
  return (
    <section id="sustainability" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2c4f5e] mb-4">
            SUSTAINABILITY
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Creating lasting value through responsible and sustainable mining practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {initiatives.map((initiative, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#5b9bb5] text-white mx-auto mb-4">
                <initiative.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-[#2c4f5e] mb-3">
                {initiative.title}
              </h3>
              <p className="text-gray-600">
                {initiative.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-[#2c4f5e] mb-4 text-center">
            Our Commitment
          </h3>
          <p className="text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
            IZIMBIWA MINING is committed to operating in a manner that respects the environment, 
            contributes to the well-being of our host communities, and creates sustainable 
            value for all stakeholders. We believe that responsible mining is essential to 
            our long-term success and the prosperity of the regions in which we operate.
          </p>
        </div>
      </div>
    </section>
  );
}
