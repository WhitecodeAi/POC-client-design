import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, Star, Sparkles, Crown } from "lucide-react";

export default function Packages() {
  const navigate = useNavigate();
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const packages = [
    {
      id: 1,
      name: "Basic",
      icon: Star,
      price: "$29",
      period: "/month",
      description: "Perfect for small institutions getting started",
      features: [
        "5 Design Templates",
        "Basic Customization",
        "Standard Logo Creation",
        "PDF Export",
        "Email Support"
      ],
      color: "slate",
      popular: false
    },
    {
      id: 2,
      name: "Professional",
      icon: Sparkles,
      price: "$79",
      period: "/month",
      description: "Ideal for growing educational institutions",
      features: [
        "25 Design Templates",
        "Advanced Customization",
        "Premium Logo Suite",
        "Multiple Export Formats",
        "Branding Guidelines",
        "Priority Support",
        "Team Collaboration"
      ],
      color: "violet",
      popular: true
    },
    {
      id: 3,
      name: "Enterprise",
      icon: Crown,
      price: "$199",
      period: "/month",
      description: "Complete solution for large institutions",
      features: [
        "Unlimited Templates",
        "Custom Design Tools",
        "Brand Management",
        "Multi-format Export",
        "Design System Creation",
        "Dedicated Account Manager",
        "API Integration",
        "White-label Solution"
      ],
      color: "gold",
      popular: false
    }
  ];

  const handleSelectPackage = async (packageId: number) => {
    setSelectedPackage(packageId);
    setIsLoading(true);

    try {
      // Simulate package selection processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log("Selected package:", packageId);
      
      // Navigate to branding setup with selected package
      navigate("/branding-setup", { state: { selectedPackage: packageId } });
    } catch (error) {
      console.error("Error selecting package:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCardColorClasses = (color: string, isSelected: boolean, isPopular: boolean) => {
    if (isSelected) {
      return "border-violet-500 bg-violet-50 shadow-lg scale-105";
    }
    if (isPopular) {
      return "border-violet-200 shadow-md";
    }
    return "border-slate-200 hover:border-violet-300 hover:shadow-md";
  };

  const getButtonColorClasses = (color: string) => {
    switch (color) {
      case "violet":
        return "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700";
      case "gold":
        return "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700";
      default:
        return "bg-slate-600 hover:bg-slate-700";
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
                onClick={() => navigate("/add-client")}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Institution Form
              </Button>
              <div className="h-6 w-px bg-slate-200"></div>
              <h1 className="text-xl font-semibold text-slate-900">Choose Your Package</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Select Your Design Package
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Choose the perfect package for your institution's design needs. 
            Start creating professional marketing materials today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            const isSelected = selectedPackage === pkg.id;
            
            return (
              <Card 
                key={pkg.id}
                className={`relative transition-all duration-300 ${getCardColorClasses(pkg.color, isSelected, pkg.popular)}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                    pkg.color === 'violet' ? 'bg-gradient-to-br from-violet-500 to-indigo-600' :
                    pkg.color === 'gold' ? 'bg-gradient-to-br from-amber-400 to-orange-500' :
                    'bg-slate-500'
                  }`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <CardTitle className="text-2xl">Package {pkg.id}</CardTitle>
                  <CardDescription className="text-lg font-semibold text-slate-900">
                    {pkg.name}
                  </CardDescription>
                  <p className="text-slate-600 mt-2">{pkg.description}</p>
                  
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-slate-900">{pkg.price}</span>
                    <span className="text-slate-600 ml-1">{pkg.period}</span>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <Check className="h-4 w-4 text-green-600 mr-3 flex-shrink-0" />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    onClick={() => handleSelectPackage(pkg.id)}
                    disabled={isLoading}
                    className={`w-full h-12 text-white font-medium ${getButtonColorClasses(pkg.color)}`}
                  >
                    {isLoading && selectedPackage === pkg.id ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                        <span>Processing...</span>
                      </div>
                    ) : isSelected ? (
                      <div className="flex items-center space-x-2">
                        <Check className="h-4 w-4" />
                        <span>Selected</span>
                      </div>
                    ) : (
                      `Choose Package ${pkg.id}`
                    )}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Features Comparison */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-8">
            Why Choose Our Design Packages?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Star className="h-6 w-6 text-violet-600" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Professional Templates</h4>
              <p className="text-slate-600 text-sm">
                Access to professionally designed templates specifically created for educational institutions
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-6 w-6 text-violet-600" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Easy Customization</h4>
              <p className="text-slate-600 text-sm">
                Intuitive design tools that make it easy to customize and brand your materials
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Crown className="h-6 w-6 text-violet-600" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Export & Share</h4>
              <p className="text-slate-600 text-sm">
                Export your designs in multiple formats and share them across all your channels
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <p className="text-slate-600 mb-4">
            Need help choosing the right package?
          </p>
          <Button variant="outline">
            Contact Our Team
          </Button>
        </div>
      </main>
    </div>
  );
}
