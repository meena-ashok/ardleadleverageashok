import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useLocation } from "react-router-dom";

const BreadcrumbNav = () => {
  const location = useLocation();
  
  // Only show breadcrumbs on specific sections
  const getBreadcrumbItems = () => {
    const hash = location.hash;
    
    const items = [
      { label: "Home", href: "/" }
    ];
    
    switch (hash) {
      case "#services":
        items.push({ label: "Services", href: "#services" });
        break;
      case "#packages":
        items.push({ label: "Packages", href: "#packages" });
        break;
      case "#about":
        items.push({ label: "About", href: "#about" });
        break;
      case "#faq":
        items.push({ label: "FAQ", href: "#faq" });
        break;
      case "#contact":
        items.push({ label: "Contact", href: "#contact" });
        break;
      default:
        return null; // Don't show breadcrumbs on home
    }
    
    return items;
  };
  
  const breadcrumbItems = getBreadcrumbItems();
  
  if (!breadcrumbItems) return null;
  
  return (
    <div className="container mx-auto px-4 py-4">
      <Breadcrumb>
        <BreadcrumbList>
          {breadcrumbItems.map((item, index) => (
            <div key={item.href} className="flex items-center">
              <BreadcrumbItem>
                {index === breadcrumbItems.length - 1 ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < breadcrumbItems.length - 1 && <BreadcrumbSeparator />}
            </div>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};

export default BreadcrumbNav;