import { Home, User, FileText, Briefcase, Image, Quote, Mail, Linkedin, Twitter, Youtube } from "lucide-react";

type Section = "home" | "about" | "resume" | "projects" | "gallery" | "testimonials" | "contact";

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  isMobileOpen: boolean;
}

const navigationItems = [
  { id: "home" as Section, label: "Home", icon: Home },
  { id: "about" as Section, label: "About", icon: User },
  { id: "resume" as Section, label: "Resume", icon: FileText },
  { id: "projects" as Section, label: "Projects", icon: Briefcase },
  { id: "gallery" as Section, label: "Gallery", icon: Image },
  { id: "testimonials" as Section, label: "Testimonials", icon: Quote },
  { id: "contact" as Section, label: "Contact", icon: Mail },
];

export default function Sidebar({ activeSection, onSectionChange, isMobileOpen }: SidebarProps) {
  const sidebarClasses = `
    fixed left-0 top-0 h-full w-80 bg-white sidebar-shadow z-40 
    transition-transform duration-300 ease-in-out
    ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
  `;

  return (
    <div className={sidebarClasses}>
      {/* Profile Section */}
      <div className="p-8 text-center border-b border-gray-200">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
          alt="Keshav Gautam Professional Portrait"
          className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg object-cover"
        />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Keshav Gautam</h2>
        <p className="text-sm portfolio-secondary">HR Manager & AI Innovator</p>
      </div>

      {/* Navigation */}
      <nav className="p-6">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`
                    w-full flex items-center p-3 rounded-lg transition-colors focus-visible
                    ${isActive 
                      ? "portfolio-primary bg-blue-50" 
                      : "text-gray-600 nav-link-hover"
                    }
                  `}
                >
                  <IconComponent className="w-5 h-5 mr-3" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="absolute bottom-6 left-6 right-6 text-center">
        <div className="flex justify-center space-x-4 mb-4">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition-colors focus-visible"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition-colors focus-visible"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition-colors focus-visible"
          >
            <Youtube className="w-5 h-5" />
          </a>
        </div>
        <p className="text-xs text-gray-500">© 2024 Keshav Gautam</p>
      </div>
    </div>
  );
}
