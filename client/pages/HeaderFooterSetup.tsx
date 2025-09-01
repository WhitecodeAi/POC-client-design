import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, ArrowRight, Upload, X, CheckCircle, MapPin, Phone, Mail, Globe } from "lucide-react";

export default function HeaderFooterSetup() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const selectedPackage = location.state?.selectedPackage || 1;
  const brandingData = location.state?.branding || null;
  const packageNames = { 1: "Basic", 2: "Professional", 3: "Enterprise" };

  // Header background designs
  const backgroundDesigns = [
    {
      id: 'abstract-curves',
      name: 'Abstract Curves',
      description: 'Flowing curved patterns with gradient overlay',
      preview: '∼∼∼ Curved flowing design ∼∼∼'
    },
    {
      id: 'geometric-waves',
      name: 'Geometric Waves',
      description: 'Modern geometric wave patterns',
      preview: '▲▼▲ Geometric wave patterns ▲▼▲'
    },
    {
      id: 'subtle-lines',
      name: 'Subtle Lines',
      description: 'Clean diagonal line patterns',
      preview: '/// Diagonal line patterns ///'
    },
    {
      id: 'dots-pattern',
      name: 'Dots Pattern',
      description: 'Elegant dotted background pattern',
      preview: '••• Dotted elegant pattern •••'
    },
    {
      id: 'minimal-gradient',
      name: 'Minimal Gradient',
      description: 'Simple gradient with no patterns',
      preview: '─── Clean gradient background ───'
    }
  ];

  // Header state
  const [headerData, setHeaderData] = useState({
    backgroundDesign: 'abstract-curves',
    showLogo: true,
    collegeName: "",
    accreditation: "",
    address: "",
    phoneNumber: "",
    email: "",
    website: "",
    showCollegeName: true,
    showAccreditation: true,
    showAddress: true,
    showPhone: true,
    showEmail: true,
    showWebsite: true
  });

  // Footer state
  const [footerData, setFooterData] = useState({
    showLogo: true,
    showMap: true,
    mapLocation: "",
    quickLinks: [
      { name: "About Us", url: "#", enabled: true },
      { name: "Admissions", url: "#", enabled: true },
      { name: "Academic Programs", url: "#", enabled: true },
      { name: "Faculty", url: "#", enabled: true },
      { name: "Contact", url: "#", enabled: true },
      { name: "Library", url: "#", enabled: false }
    ],
    showVisitorCounter: true,
    copyrightText: "",
    showCopyright: true
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleHeaderChange = (field: string, value: string | boolean) => {
    setHeaderData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFooterChange = (field: string, value: string | boolean) => {
    setFooterData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleQuickLinkChange = (index: number, field: string, value: string | boolean) => {
    setFooterData(prev => ({
      ...prev,
      quickLinks: prev.quickLinks.map((link, i) => 
        i === index ? { ...link, [field]: value } : link
      )
    }));
  };

  const addQuickLink = () => {
    setFooterData(prev => ({
      ...prev,
      quickLinks: [...prev.quickLinks, { name: "", url: "#", enabled: true }]
    }));
  };

  const removeQuickLink = (index: number) => {
    setFooterData(prev => ({
      ...prev,
      quickLinks: prev.quickLinks.filter((_, i) => i !== index)
    }));
  };

  const handleContinue = async () => {
    setIsLoading(true);
    
    try {
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate to components with all data
      navigate("/components", { 
        state: { 
          selectedPackage,
          branding: brandingData,
          headerFooter: {
            header: headerData,
            footer: footerData
          }
        } 
      });
    } catch (error) {
      console.error("Error processing header/footer setup:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const canContinue = headerData.collegeName.trim() !== "" || !headerData.showCollegeName;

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
                onClick={() => navigate("/branding-setup", { state: { selectedPackage } })}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Branding
              </Button>
              <div className="h-6 w-px bg-slate-200"></div>
              <h1 className="text-xl font-semibold text-slate-900">Header & Footer Setup</h1>
              <Badge variant="secondary">
                Package {selectedPackage}: {packageNames[selectedPackage as keyof typeof packageNames]}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Customize Your Header & Footer
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Configure what information to display in your website's header and footer. 
            All fields are optional - include only what you want visitors to see.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                ✓
              </div>
              <span className="ml-2 text-sm text-gray-600">Package Selected</span>
            </div>
            <div className="w-8 h-px bg-slate-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                ✓
              </div>
              <span className="ml-2 text-sm text-gray-600">Branding Setup</span>
            </div>
            <div className="w-8 h-px bg-slate-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                3
              </div>
              <span className="ml-2 text-sm text-gray-600">Header & Footer</span>
            </div>
            <div className="w-8 h-px bg-slate-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-slate-300 text-slate-600 rounded-full flex items-center justify-center text-sm font-semibold">
                4
              </div>
              <span className="ml-2 text-sm text-gray-600">Select Components</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Header Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="w-2 h-8 bg-violet-600 rounded"></div>
                <span>Header Configuration</span>
              </CardTitle>
              <p className="text-sm text-slate-600">
                Configure what information appears in your website header
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Background Design Selection */}
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-3 block">Choose Background Design</Label>
                  <p className="text-xs text-slate-500 mb-4">Select a beautiful background pattern for your header</p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {backgroundDesigns.map((design) => (
                    <div
                      key={design.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        headerData.backgroundDesign === design.id
                          ? 'border-violet-500 bg-violet-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleHeaderChange('backgroundDesign', design.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{design.name}</h4>
                          <p className="text-xs text-gray-500 mt-1">{design.description}</p>
                          <div className="mt-2 text-xs font-mono text-gray-400 whitespace-pre-line bg-gray-50 p-2 rounded text-center">
                            {design.preview}
                          </div>
                        </div>
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          headerData.backgroundDesign === design.id
                            ? 'bg-violet-500 border-violet-500'
                            : 'border-gray-300'
                        }`}>
                          {headerData.backgroundDesign === design.id && (
                            <div className="w-full h-full rounded-full bg-white scale-50"></div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Logo Setting */}
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Show Logo</Label>
                  <p className="text-xs text-slate-500">Display your main logo in header</p>
                </div>
                <Switch
                  checked={headerData.showLogo}
                  onCheckedChange={(checked) => handleHeaderChange('showLogo', checked)}
                />
              </div>

              {/* College Name */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">College Name</Label>
                  <Switch
                    checked={headerData.showCollegeName}
                    onCheckedChange={(checked) => handleHeaderChange('showCollegeName', checked)}
                  />
                </div>
                {headerData.showCollegeName && (
                  <Input
                    placeholder="Enter your institution name"
                    value={headerData.collegeName}
                    onChange={(e) => handleHeaderChange('collegeName', e.target.value)}
                  />
                )}
              </div>

              {/* Accreditation */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Accreditation</Label>
                  <Switch
                    checked={headerData.showAccreditation}
                    onCheckedChange={(checked) => handleHeaderChange('showAccreditation', checked)}
                  />
                </div>
                {headerData.showAccreditation && (
                  <Input
                    placeholder="e.g., NAAC A+ Accredited"
                    value={headerData.accreditation}
                    onChange={(e) => handleHeaderChange('accreditation', e.target.value)}
                  />
                )}
              </div>

              {/* Address */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Address</Label>
                  <Switch
                    checked={headerData.showAddress}
                    onCheckedChange={(checked) => handleHeaderChange('showAddress', checked)}
                  />
                </div>
                {headerData.showAddress && (
                  <Textarea
                    placeholder="Enter your institution address"
                    value={headerData.address}
                    onChange={(e) => handleHeaderChange('address', e.target.value)}
                    rows={2}
                  />
                )}
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 gap-4">
                {/* Phone */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Phone Number</Label>
                    <Switch
                      checked={headerData.showPhone}
                      onCheckedChange={(checked) => handleHeaderChange('showPhone', checked)}
                    />
                  </div>
                  {headerData.showPhone && (
                    <Input
                      placeholder="+1 (555) 123-4567"
                      value={headerData.phoneNumber}
                      onChange={(e) => handleHeaderChange('phoneNumber', e.target.value)}
                    />
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Email</Label>
                    <Switch
                      checked={headerData.showEmail}
                      onCheckedChange={(checked) => handleHeaderChange('showEmail', checked)}
                    />
                  </div>
                  {headerData.showEmail && (
                    <Input
                      placeholder="info@college.edu"
                      value={headerData.email}
                      onChange={(e) => handleHeaderChange('email', e.target.value)}
                    />
                  )}
                </div>

                {/* Website */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium">Website</Label>
                    <Switch
                      checked={headerData.showWebsite}
                      onCheckedChange={(checked) => handleHeaderChange('showWebsite', checked)}
                    />
                  </div>
                  {headerData.showWebsite && (
                    <Input
                      placeholder="www.college.edu"
                      value={headerData.website}
                      onChange={(e) => handleHeaderChange('website', e.target.value)}
                    />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="w-2 h-8 bg-violet-600 rounded"></div>
                <span>Footer Configuration</span>
              </CardTitle>
              <p className="text-sm text-slate-600">
                Configure your website footer content and links
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo Setting */}
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Show Logo</Label>
                  <p className="text-xs text-slate-500">Display logo in footer</p>
                </div>
                <Switch
                  checked={footerData.showLogo}
                  onCheckedChange={(checked) => handleFooterChange('showLogo', checked)}
                />
              </div>

              {/* Map Location */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Google Map</Label>
                  <Switch
                    checked={footerData.showMap}
                    onCheckedChange={(checked) => handleFooterChange('showMap', checked)}
                  />
                </div>
                {footerData.showMap && (
                  <Input
                    placeholder="Enter location for Google Maps embed"
                    value={footerData.mapLocation}
                    onChange={(e) => handleFooterChange('mapLocation', e.target.value)}
                  />
                )}
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Quick Links</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={addQuickLink}
                  >
                    Add Link
                  </Button>
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {footerData.quickLinks.map((link, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Switch
                        checked={link.enabled}
                        onCheckedChange={(checked) => handleQuickLinkChange(index, 'enabled', checked)}
                      />
                      <Input
                        placeholder="Link name"
                        value={link.name}
                        onChange={(e) => handleQuickLinkChange(index, 'name', e.target.value)}
                        className="flex-1"
                        disabled={!link.enabled}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeQuickLink(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visitor Counter */}
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Visitor Counter</Label>
                  <p className="text-xs text-slate-500">Show website visitor count</p>
                </div>
                <Switch
                  checked={footerData.showVisitorCounter}
                  onCheckedChange={(checked) => handleFooterChange('showVisitorCounter', checked)}
                />
              </div>

              {/* Copyright */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Copyright Text</Label>
                  <Switch
                    checked={footerData.showCopyright}
                    onCheckedChange={(checked) => handleFooterChange('showCopyright', checked)}
                  />
                </div>
                {footerData.showCopyright && (
                  <Textarea
                    placeholder="© 2024 Your Institution Name. All rights reserved."
                    value={footerData.copyrightText}
                    onChange={(e) => handleFooterChange('copyrightText', e.target.value)}
                    rows={2}
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Continue Button */}
        <div className="flex justify-center mt-12">
          <Button
            onClick={handleContinue}
            disabled={!canContinue || isLoading}
            size="lg"
            className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-3"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processing...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <span>Continue to Components</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            )}
          </Button>
        </div>
      </main>
    </div>
  );
}
