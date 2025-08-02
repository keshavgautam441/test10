import { Star } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dr. Rajesh Sharma",
      role: "Dean, DAV Business College",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      testimonial: "Keshav has always stood out as an exceptional student with remarkable dedication to HR management principles. His innovative approach to integrating AI technologies with traditional HR practices is truly commendable."
    },
    {
      name: "Priya Adhikari",
      role: "HR Director, Tech Solutions Inc.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      testimonial: "Working with Keshav on AI-driven HR solutions has been an incredible experience. His expertise in prompt engineering and deep understanding of human resources creates perfect synergy for modern workplace challenges."
    },
    {
      name: "Arun Thapa",
      role: "Fashion Designer & Event Coordinator",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      testimonial: "Keshav's choreography skills and creative vision have elevated our fashion shows to new heights. His ability to blend traditional elements with modern innovation is truly remarkable."
    },
    {
      name: "Sameer Ghimire",
      role: "Tech Entrepreneur & Startup Mentor",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
      testimonial: "Keshav's leadership at LPOFT Nepal demonstrates his visionary approach to technology and innovation. His work in AI and content creation is inspiring the next generation of entrepreneurs."
    }
  ];

  return (
    <section className="p-8 lg:p-12 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center opacity-0 animate-fadeInUp">Testimonials</h2>
        <p className="text-gray-600 mb-12 text-center max-w-2xl mx-auto opacity-0 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
          Discover what colleagues, clients, and collaborators have to say about working with me. These testimonials reflect the experiences of those who have witnessed my skills and dedication.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg card-hover opacity-0 animate-slideInUp" style={{animationDelay: `${0.4 + index * 0.2}s`}}>
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 hover:scale-110 transition-transform duration-300"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic mb-4">"{testimonial.testimonial}"</p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current hover:scale-125 transition-transform duration-200" style={{animationDelay: `${i * 0.1}s`}} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}