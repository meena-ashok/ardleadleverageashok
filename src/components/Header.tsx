import { Button } from "@/components/ui/button";
import ardLogo from "@/assets/ard-logo.png";

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img src={ardLogo} alt="ARD Lead Leverage" className="h-10 w-auto" />
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-foreground hover:text-primary transition-colors cursor-pointer"
          >
            Home
          </a>
          <a href="#services" className="text-foreground hover:text-primary transition-colors">
            Services
          </a>
          <a href="#packages" className="text-foreground hover:text-primary transition-colors">  
            Packages
          </a>
          <a href="#about" className="text-foreground hover:text-primary transition-colors">
            About
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <Button variant="success" size="sm" asChild>
            <a href="https://calendly.com/ashokmeena/15min?month=2025-09" target="_blank" rel="noopener noreferrer">
              Book Meeting
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;