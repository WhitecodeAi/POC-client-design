import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  ArrowLeft, 
  ArrowRight, 
  Images, 
  MessageSquare, 
  Newspaper, 
  ExternalLink, 
  Camera,
  Layout,
  CheckCircle
} from "lucide-react";

export default function Components() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedComponents, setSelectedComponents] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const selectedPackage = location.state?.selectedPackage || 1;
  const brandingData = location.state?.branding || null;
  const headerFooterData = location.state?.headerFooter || null;
  const packageNames = { 1: "Basic", 2: "Professional", 3: "Enterprise" };

  const components = [
    {
      id: "slider-image",
      name: "Slider Image",
      description: "Eye-catching image carousel showcasing campus, events, and achievements",
      icon: Images,
      category: "Visual"
    },
    {
      id: "principal-message",
      name: "Principal's Message",
      description: "Welcome message from the principal or head of institution",
      icon: MessageSquare,
      category: "Content"
    },
    {
      id: "news-notices",
      name: "News and Notices",
      description: "Latest updates, announcements, and important notices for students",
      icon: Newspaper,
      category: "Information"
    },
    {
      id: "quick-links",
      name: "Quick Links",
      description: "Easy access to important pages like admissions, courses, and contact",
      icon: ExternalLink,
      category: "Navigation"
    },
    {
      id: "photo-gallery",
      name: "Photo Gallery",
      description: "Showcase campus life, events, and student activities through images",
      icon: Camera,
      category: "Visual"
    },
    {
      id: "about-us",
      name: "About Us",
      description: "Institution overview, history, mission, and vision statement",
      icon: MessageSquare,
      category: "Content"
    },
    {
      id: "academic-programs",
      name: "Academic Programs",
      description: "List of courses, departments, and academic offerings",
      icon: ExternalLink,
      category: "Information"
    },
    {
      id: "faculty-staff",
      name: "Faculty & Staff",
      description: "Directory of teaching and non-teaching staff with profiles",
      icon: MessageSquare,
      category: "Content"
    },
    {
      id: "admission-info",
      name: "Admission Information",
      description: "Admission process, requirements, and application forms",
      icon: ExternalLink,
      category: "Information"
    },
    {
      id: "events-calendar",
      name: "Events Calendar",
      description: "Upcoming events, seminars, workshops, and important dates",
      icon: Newspaper,
      category: "Information"
    },
    {
      id: "testimonials",
      name: "Student Testimonials",
      description: "Success stories and feedback from current and alumni students",
      icon: MessageSquare,
      category: "Content"
    },
    {
      id: "contact-info",
      name: "Contact Information",
      description: "Institution address, phone numbers, email, and location map",
      icon: ExternalLink,
      category: "Navigation"
    },
    {
      id: "virtual-tour",
      name: "Virtual Tour",
      description: "Interactive campus tour with 360° views and facility highlights",
      icon: Images,
      category: "Visual"
    },
    {
      id: "achievements",
      name: "Achievements & Awards",
      description: "Institution and student achievements, certifications, and recognitions",
      icon: Camera,
      category: "Visual"
    },
    {
      id: "library-resources",
      name: "Library Resources",
      description: "Digital library access, book catalog, and research materials",
      icon: ExternalLink,
      category: "Information"
    }
  ];

  const handleComponentToggle = (componentId: string) => {
    setSelectedComponents(prev => 
      prev.includes(componentId)
        ? prev.filter(id => id !== componentId)
        : [...prev, componentId]
    );
  };

  const handleProceed = async () => {
    if (selectedComponents.length === 0) {
      alert("Please select at least one component for your homepage.");
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log("Selected components:", selectedComponents);
      console.log("Selected package:", selectedPackage);
      
      // Navigate to homepage template with selected components, package, branding, and header/footer data
      navigate("/template", {
        state: {
          selectedPackage,
          selectedComponents,
          branding: brandingData,
          headerFooter: headerFooterData
        }
      });
    } catch (error) {
      console.error("Error processing component selection:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Visual": return "bg-blue-100 text-blue-700";
      case "Content": return "bg-green-100 text-green-700";
      case "Information": return "bg-orange-100 text-orange-700";
      case "Navigation": return "bg-purple-100 text-purple-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/header-footer-setup", { state: { selectedPackage, branding: brandingData } })}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Header & Footer
              </Button>
              <div className="h-6 w-px bg-slate-200"></div>
              <h1 className="text-xl font-semibold text-slate-900">Select Homepage Components</h1>
              <Badge variant="secondary">
                Package {selectedPackage}: {packageNames[selectedPackage as keyof typeof packageNames]}
              </Badge>
            </div>

            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="text-sm">
                {selectedComponents.length} component{selectedComponents.length !== 1 ? 's' : ''} selected
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-2xl flex items-center justify-center">
              <Layout className="h-8 w-8 text-violet-600" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Choose Your Homepage Components
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Select the components you want to display on your institution's homepage. 
            You can customize and arrange these components in the design studio.
          </p>
        </div>

        {/* Components List */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Available Components</CardTitle>
              <CardDescription>
                Select the components you want to include on your homepage
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-200">
                {components.map((component) => {
                  const Icon = component.icon;
                  const isSelected = selectedComponents.includes(component.id);

                  return (
                    <div
                      key={component.id}
                      className={`p-4 cursor-pointer transition-all duration-200 hover:bg-slate-50 ${
                        isSelected ? 'bg-violet-50 border-l-4 border-violet-500' : ''
                      }`}
                      onClick={() => handleComponentToggle(component.id)}
                    >
                      <div className="flex items-center space-x-4">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => handleComponentToggle(component.id)}
                        />

                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? 'bg-violet-600 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3">
                            <h3 className="font-medium text-slate-900">{component.name}</h3>
                            <Badge className={getCategoryColor(component.category)}>
                              {component.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600 mt-1">{component.description}</p>
                        </div>

                        {isSelected && (
                          <CheckCircle className="h-5 w-5 text-violet-600 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Selected Components Summary */}
        {selectedComponents.length > 0 && (
          <Card className="mb-8 bg-violet-50 border-violet-200">
            <CardHeader>
              <CardTitle className="flex items-center text-violet-900">
                <CheckCircle className="h-5 w-5 mr-2" />
                Selected Components ({selectedComponents.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {selectedComponents.map(componentId => {
                  const component = components.find(c => c.id === componentId);
                  return (
                    <Badge key={componentId} variant="secondary" className="bg-white">
                      {component?.name}
                    </Badge>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <Button
            variant="outline"
            onClick={() => navigate("/header-footer-setup", { state: { selectedPackage, branding: brandingData } })}
            disabled={isLoading}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Header & Footer
          </Button>
          
          <Button
            onClick={handleProceed}
            disabled={isLoading || selectedComponents.length === 0}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 px-8"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Processing...</span>
              </div>
            ) : (
              <>
                Proceed to Design
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        {/* Help Text */}
        <div className="text-center mt-8">
          <p className="text-sm text-slate-500">
            You can add, remove, or rearrange these components later in the design studio
          </p>
        </div>
      </main>
    </div>
  );
}
