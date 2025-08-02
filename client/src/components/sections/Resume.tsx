import { CheckCircle } from "lucide-react";

export default function ResumeSection() {
  return (
    <section className="p-8 lg:p-12 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 opacity-0 animate-fadeInUp">Resume</h2>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="opacity-0 animate-slideInLeft" style={{animationDelay: '0.2s'}}>
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Education</h3>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600 card-hover opacity-0 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
                <h4 className="text-lg font-semibold text-gray-800">Master of Business Administration (MBA)</h4>
                <p className="portfolio-accent font-medium">HR Management Specialization</p>
                <p className="text-gray-600 text-sm mb-2">DAV Business College</p>
                <p className="text-xs text-gray-500">2021 - 2023</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-cyan-600 card-hover opacity-0 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
                <h4 className="text-lg font-semibold text-gray-800">Certified Prompt Engineer</h4>
                <p className="portfolio-accent font-medium">AI & Machine Learning</p>
                <p className="text-gray-600 text-sm mb-2">Vanderbilt University</p>
                <p className="text-xs text-gray-500">2023</p>
              </div>
            </div>
            
            <h3 className="text-2xl font-semibold mb-6 mt-12 text-gray-800 opacity-0 animate-fadeInUp" style={{animationDelay: '0.8s'}}>Certifications</h3>
            <div className="bg-white p-6 rounded-lg shadow-md card-hover opacity-0 animate-scaleIn" style={{animationDelay: '1s'}}>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  Fashion Choreographer Certification
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  Public Relations Specialist
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  Leadership Development Program
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  Digital Marketing Certification
                </li>
              </ul>
            </div>
          </div>
          
          <div className="opacity-0 animate-slideInRight" style={{animationDelay: '0.4s'}}>
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Professional Experience</h3>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600 card-hover opacity-0 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
                <h4 className="text-lg font-semibold text-gray-800">Founder & CEO</h4>
                <p className="portfolio-accent font-medium">LPOFT Nepal</p>
                <p className="text-xs text-gray-500 mb-3">2022 - Present</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Leading innovative initiatives in technology and education</li>
                  <li>• Developing AI-driven solutions for business optimization</li>
                  <li>• Managing cross-functional teams and strategic partnerships</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-cyan-600 card-hover opacity-0 animate-fadeInUp" style={{animationDelay: '0.8s'}}>
                <h4 className="text-lg font-semibold text-gray-800">Fashion Choreographer & Trainer</h4>
                <p className="portfolio-accent font-medium">Freelance</p>
                <p className="text-xs text-gray-500 mb-3">2020 - Present</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Choreographing fashion shows and cultural events</li>
                  <li>• Training aspiring models and performers</li>
                  <li>• Collaborating with fashion brands and designers</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500 card-hover opacity-0 animate-fadeInUp" style={{animationDelay: '1s'}}>
                <h4 className="text-lg font-semibold text-gray-800">Content Creator</h4>
                <p className="portfolio-accent font-medium">YouTube & Digital Media</p>
                <p className="text-xs text-gray-500 mb-3">2019 - Present</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Creating educational and entertainment content</li>
                  <li>• Building engaged communities across platforms</li>
                  <li>• Leveraging AI tools for content optimization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}