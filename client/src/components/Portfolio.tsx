import { useState, useEffect, useRef } from "react";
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

const sections: Section[] = ["home", "about", "resume", "projects", "gallery", "testimonials", "contact"];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number>(0);
  const lastScrollTime = useRef<number>(0);

  const handleSectionChange = (section: Section, fromScroll = false) => {
    if (section === activeSection) return;
    
    if (!fromScroll) {
      setIsScrolling(false);
    }
    
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveSection(section);
      setIsMobileMenuOpen(false);
      setIsTransitioning(false);
    }, 150);
  };

  const handleWheelScroll = (e: WheelEvent) => {
    e.preventDefault();
    
    const now = Date.now();
    if (now - lastScrollTime.current < 1000 || isTransitioning) return;
    
    lastScrollTime.current = now;
    setIsScrolling(true);
    
    const currentIndex = sections.indexOf(activeSection);
    let nextIndex;
    
    if (e.deltaY > 0 && currentIndex < sections.length - 1) {
      nextIndex = currentIndex + 1;
    } else if (e.deltaY < 0 && currentIndex > 0) {
      nextIndex = currentIndex - 1;
    }
    
    if (nextIndex !== undefined) {
      handleSectionChange(sections[nextIndex], true);
    }
  };

  const handleTouchStart = (e: TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (isTransitioning) return;
    
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;
    const threshold = 50;
    
    if (Math.abs(diff) > threshold) {
      const now = Date.now();
      if (now - lastScrollTime.current < 1000) return;
      
      lastScrollTime.current = now;
      setIsScrolling(true);
      
      const currentIndex = sections.indexOf(activeSection);
      let nextIndex;
      
      if (diff > 0 && currentIndex < sections.length - 1) {
        nextIndex = currentIndex + 1;
      } else if (diff < 0 && currentIndex > 0) {
        nextIndex = currentIndex - 1;
      }
      
      if (nextIndex !== undefined) {
        handleSectionChange(sections[nextIndex], true);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (isTransitioning) return;
    
    const currentIndex = sections.indexOf(activeSection);
    let nextIndex;
    
    if (e.key === 'ArrowDown' && currentIndex < sections.length - 1) {
      e.preventDefault();
      nextIndex = currentIndex + 1;
    } else if (e.key === 'ArrowUp' && currentIndex > 0) {
      e.preventDefault();
      nextIndex = currentIndex - 1;
    }
    
    if (nextIndex !== undefined) {
      handleSectionChange(sections[nextIndex], true);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('wheel', handleWheelScroll, { passive: false });
    container.addEventListener('touchstart', handleTouchStart);
    container.addEventListener('touchend', handleTouchEnd);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      container.removeEventListener('wheel', handleWheelScroll);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeSection, isTransitioning]);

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
    <div className="min-h-screen portfolio-bg" ref={containerRef}>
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

      {/* Section Indicators */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:flex flex-col space-y-3">
        {sections.map((section, index) => (
          <button
            key={section}
            onClick={() => handleSectionChange(section)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === section 
                ? 'bg-blue-600 scale-125' 
                : 'bg-gray-400 hover:bg-gray-600'
            }`}
            title={section.charAt(0).toUpperCase() + section.slice(1)}
          />
        ))}
      </div>

      {/* Scroll Hint */}
      {activeSection === 'home' && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40 text-center opacity-70">
          <p className="text-sm text-gray-600 mb-2">Scroll or use arrow keys to navigate</p>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full mx-auto relative">
            <div className="w-1 h-3 bg-gray-400 rounded-full absolute top-2 left-1/2 transform -translate-x-1/2 animate-bounce"></div>
          </div>
        </div>
      )}
    </div>
  );
}
