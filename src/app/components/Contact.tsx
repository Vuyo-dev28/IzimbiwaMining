import { Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2c4f5e] mb-4">
            CONTACT US
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with our team for investor relations, media inquiries, or general questions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <Input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="How can we help you?"
                />
              </div>
              <Button className="w-full bg-[#5b9bb5] hover:bg-[#4a8aa4] text-white py-6 text-base font-medium">
                SEND MESSAGE
              </Button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-[#2c4f5e] mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-[#5b9bb5] mt-1 flex-shrink-0" />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-900">Head Office</p>
                    <p className="text-gray-600 mt-1">Suite 2300, 1055 West Georgia Street</p>
                    <p className="text-gray-600">Vancouver, BC V6E 3P3</p>
                    <p className="text-gray-600">Canada</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-[#5b9bb5] mt-1 flex-shrink-0" />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600 mt-1">+1 (604) 689-7842</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-[#5b9bb5] mt-1 flex-shrink-0" />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600 mt-1">info@IZIMBIWA MINING.com</p>
                    <p className="text-gray-600">investor@IZIMBIWA MINING.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#2c4f5e] text-white p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-3">Investor Relations</h4>
              <p className="text-white/90 mb-4">
                For investor inquiries, financial reports, and shareholder information, please contact our investor relations team.
              </p>
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                INVESTOR CENTER
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}