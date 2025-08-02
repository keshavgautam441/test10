import { Briefcase, Award, Video, Users } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="p-8 lg:p-12 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 opacity-0 animate-fadeInUp">About Me</h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="opacity-0 animate-slideInLeft" style={{animationDelay: '0.2s'}}>
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="HR Management Professional"
              className="rounded-xl shadow-lg w-full h-auto hover:shadow-2xl transition-shadow duration-500"
            />
          </div>
          <div className="opacity-0 animate-slideInRight" style={{animationDelay: '0.4s'}}>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800">HR Professional & AI Innovator</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              With a strong foundation in business administration, extensive expertise in HR management, and a passion for leveraging AI and innovative technologies, I am committed to making a meaningful impact in every endeavor I undertake.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              My achievements and leadership roles reflect my dedication to excellence, creativity, and continuous learning. As the founder of LPOFT Nepal, I strive to drive forward-thinking initiatives that inspire and transform lives.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether through my work in media, my role as a trainer and choreographer, or my involvement in AI and content creation, I am passionate about pushing boundaries and exploring new possibilities.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center card-hover opacity-0 animate-scaleIn" style={{animationDelay: '0.6s'}}>
            <Briefcase className="w-8 h-8 portfolio-primary mx-auto mb-3" />
            <h4 className="font-semibold mb-2">MBA in HR</h4>
            <p className="text-sm text-gray-600">DAV Business College</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center card-hover opacity-0 animate-scaleIn" style={{animationDelay: '0.7s'}}>
            <Award className="w-8 h-8 portfolio-primary mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Prompt Engineer</h4>
            <p className="text-sm text-gray-600">Vanderbilt University</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center card-hover opacity-0 animate-scaleIn" style={{animationDelay: '0.8s'}}>
            <Video className="w-8 h-8 portfolio-primary mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Content Creator</h4>
            <p className="text-sm text-gray-600">YouTube & Media</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center card-hover opacity-0 animate-scaleIn" style={{animationDelay: '0.9s'}}>
            <Users className="w-8 h-8 portfolio-primary mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Founder</h4>
            <p className="text-sm text-gray-600">LPOFT Nepal</p>
          </div>
        </div>
      </div>
    </section>
  );
}