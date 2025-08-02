import { GraduationCap, Bot, Users, ArrowRight, ChevronDown } from "lucide-react";

interface HomeSectionProps {
  onNavigate: (section: "about") => void;
}

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  return (
    <section className="min-h-screen flex flex-col justify-center p-8 lg:p-12 relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12 animate-fadeInUp">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight">
            I'm <span className="portfolio-primary">Keshav Gautam</span>
          </h1>
          <h2 className="text-2xl lg:text-3xl text-gray-600 mb-8">
            HR Manager & <span className="portfolio-accent">AI Innovator</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Welcome to my personal website! I am an accomplished professional with a Master's in Business Administration (MBA) specializing in HR Management from DAV Business College and A Certified Prompt Engineer from Vanderbilt University.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12 animate-slideInUp">
          <div className="bg-white p-6 rounded-xl shadow-lg card-hover opacity-0 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            <div className="portfolio-primary text-3xl mb-4">
              <GraduationCap className="w-8 h-8 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Educational Excellence</h3>
            <p className="text-gray-600">MBA in HR Management with specialized training in modern business practices</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg card-hover opacity-0 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
            <div className="portfolio-primary text-3xl mb-4">
              <Bot className="w-8 h-8 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-3">AI Innovation</h3>
            <p className="text-gray-600">Certified Prompt Engineer driving technological advancement</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg card-hover opacity-0 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
            <div className="portfolio-primary text-3xl mb-4">
              <Users className="w-8 h-8 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Leadership</h3>
            <p className="text-gray-600">Founder of LPOFT Nepal, inspiring transformation</p>
          </div>
        </div>

        <div className="opacity-0 animate-fadeInUp" style={{animationDelay: '0.8s'}}>
          <button
            onClick={() => onNavigate("about")}
            className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 font-medium focus-visible hover:shadow-lg hover:scale-105"
          >
            Learn More About Me <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-bounce" style={{animationDelay: '1s'}}>
        <ChevronDown className="w-6 h-6 text-gray-400" />
      </div>
    </section>
  );
}
