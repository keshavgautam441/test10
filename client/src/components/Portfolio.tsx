import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "./Sidebar";
import HomeSection from "./sections/Home";
import AboutSection from "./sections/About";
import ResumeSection from "./sections/Resume";
import ProjectsSection from "./sections/Projects";
import GallerySection from "./sections/Gallery";
import TestimonialsSection from "./sections/Testimonials";
import ContactSection from "./sections/Contact";

type Section = "home" | "about" | "resume" | "projects" | "gallery" | "testimonials" | "contact";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleSectionChange = (section: Section) => {
    if (section === activeSection) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveSection(section);
      setIsMobileMenuOpen(false);
      setIsTransitioning(false);
    }, 150);
  };

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <HomeSection onNavigate={handleSectionChange} />;
      case "about":
        return <AboutSection />;
      case "resume":
        return <ResumeSection />;
      case "projects":
        return <ProjectsSection onNavigate={handleSectionChange} />;
      case "gallery":
        return <GallerySection />;
      case "testimonials":
        return <TestimonialsSection />;
      case "contact":
        return <ContactSection />;
      default:
        return <HomeSection onNavigate={handleSectionChange} />;
    }
  };

  return (
    <div className="min-h-screen portfolio-bg">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-3 rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300 focus-visible hover:scale-105"
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        isMobileOpen={isMobileMenuOpen}
      />

      {/* Main Content */}
      <div className="lg:ml-80 min-h-screen overflow-hidden">
        <div 
          className={`transition-all duration-500 ease-in-out transform ${
            isTransitioning 
              ? 'opacity-0 translate-y-4' 
              : 'opacity-100 translate-y-0'
          }`}
        >
          {renderSection()}
        </div>
      </div>
    </div>
  );
}
