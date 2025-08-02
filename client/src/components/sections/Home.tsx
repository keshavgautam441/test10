import { GraduationCap, Bot, Users, ArrowRight } from "lucide-react";

interface HomeSectionProps {
  onNavigate: (section: "about") => void;
}

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  return (
    <section className="p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6">
            Journey of <span className="portfolio-primary">Passion</span>,{" "}
            <span className="portfolio-accent">Dedication</span>, and{" "}
            <span className="portfolio-primary">Innovation</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Welcome to my personal website! I am Keshav Gautam, an accomplished professional with a Master's in Business Administration (MBA) specializing in HR Management from DAV Business College and A Certified Prompt Engineer from Vanderbilt University.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-lg card-hover">
            <div className="portfolio-primary text-3xl mb-4">
              <GraduationCap className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Educational Excellence</h3>
            <p className="text-gray-600">MBA in HR Management with specialized training in modern business practices</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg card-hover">
            <div className="portfolio-primary text-3xl mb-4">
              <Bot className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">AI Innovation</h3>
            <p className="text-gray-600">Certified Prompt Engineer driving technological advancement</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg card-hover">
            <div className="portfolio-primary text-3xl mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Leadership</h3>
            <p className="text-gray-600">Founder of LPOFT Nepal, inspiring transformation</p>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate("about")}
            className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium focus-visible"
          >
            Learn More About Me <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
