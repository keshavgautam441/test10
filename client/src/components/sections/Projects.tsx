import { GraduationCap, Trophy, Users, ArrowRight } from "lucide-react";

interface ProjectsSectionProps {
  onNavigate: (section: "contact") => void;
}

export default function ProjectsSection({ onNavigate }: ProjectsSectionProps) {
  return (
    <section className="p-8 lg:p-12 min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 opacity-0 animate-fadeInUp">Projects & Achievements</h2>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden card-hover opacity-0 animate-scaleIn" style={{animationDelay: '0.2s'}}>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
              alt="Educational Technology"
              className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Educational & Training</h3>
              <p className="text-gray-600 mb-4">
                A comprehensive review of my educational journey, professional training programs, and continuous learning initiatives in HR management and AI technologies.
              </p>
              <div className="flex items-center portfolio-primary text-sm font-medium">
                <GraduationCap className="w-4 h-4 mr-2" />
                MBA • Prompt Engineering • Leadership
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden card-hover opacity-0 animate-scaleIn" style={{animationDelay: '0.4s'}}>
            <img
              src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
              alt="Awards and Recognition"
              className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Achievements & Recognitions</h3>
              <p className="text-gray-600 mb-4">
                Highlighting my professional accomplishments, industry recognitions, and awards that demonstrate excellence in HR management, content creation, and innovation.
              </p>
              <div className="flex items-center portfolio-primary text-sm font-medium">
                <Trophy className="w-4 h-4 mr-2" />
                Industry Awards • Certifications • Recognition
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden card-hover opacity-0 animate-scaleIn" style={{animationDelay: '0.6s'}}>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"
              alt="Leadership and Teamwork"
              className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Leadership & Organizational Roles</h3>
              <p className="text-gray-600 mb-4">
                Showcasing my leadership positions, organizational responsibilities, and roles that have shaped my professional journey and impact on communities.
              </p>
              <div className="flex items-center portfolio-primary text-sm font-medium">
                <Users className="w-4 h-4 mr-2" />
                LPOFT Nepal • Team Leadership • Innovation
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-gradient rounded-xl p-8 text-white text-center opacity-0 animate-fadeInUp" style={{animationDelay: '0.8s'}}>
          <h3 className="text-2xl font-bold mb-4">Ready to Collaborate?</h3>
          <p className="mb-6">
            I invite you to connect with me and join me on this exciting journey. Together, we can create a future filled with innovation, creativity, and limitless potential.
          </p>
          <button
            onClick={() => onNavigate("contact")}
            className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 font-medium focus-visible hover:shadow-lg hover:scale-105"
          >
            Get In Touch <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}