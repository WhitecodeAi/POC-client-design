import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Upload, X, CheckCircle, ArrowRight, Palette, Wand2 } from "lucide-react";

export default function BrandingSetup() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const selectedPackage = location.state?.selectedPackage || 1;
  const packageNames = { 1: "Basic", 2: "Professional", 3: "Enterprise" };

  const [mainLogo, setMainLogo] = useState<File | null>(null);
  const [mainLogoPreview, setMainLogoPreview] = useState<string | null>(null);
  const [additionalLogos, setAdditionalLogos] = useState<File[]>([]);
  const [additionalLogoPreviews, setAdditionalLogoPreviews] = useState<string[]>([]);
  const [selectedColorTheme, setSelectedColorTheme] = useState<string>("");
  const [customPrimaryColor, setCustomPrimaryColor] = useState("#6366f1");
  const [customAccentColor, setCustomAccentColor] = useState("#f59e0b");
  const [isLoading, setIsLoading] = useState(false);

  const [extractedLogoColors, setExtractedLogoColors] = useState<string[]>([]);

  // Actual color extraction from logo image
  const extractColorsFromLogo = async (imageDataUrl: string): Promise<string[]> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);

        const imageData = ctx?.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData?.data || [];

        // Simple color extraction - get most frequent colors
        const colorCounts: { [key: string]: number } = {};

        for (let i = 0; i < pixels.length; i += 40) { // Sample every 10th pixel
          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const a = pixels[i + 3];

          // Skip transparent and very light/dark pixels
          if (a < 128 || (r > 240 && g > 240 && b > 240) || (r < 15 && g < 15 && b < 15)) continue;

          // Group similar colors
          const key = `${Math.floor(r/32)*32},${Math.floor(g/32)*32},${Math.floor(b/32)*32}`;
          colorCounts[key] = (colorCounts[key] || 0) + 1;
        }

        // Get top colors and convert to hex
        const sortedColors = Object.entries(colorCounts)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 6)
          .map(([color]) => {
            const [r, g, b] = color.split(',').map(Number);
            return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
          });

        // Select diverse colors (primary, accent, neutral)
        const extractedColors = sortedColors.slice(0, 3);
        while (extractedColors.length < 3) {
          extractedColors.push(['#6366f1', '#f59e0b', '#64748b'][extractedColors.length]);
        }

        resolve(extractedColors);
      };

      img.onerror = () => {
        // Fallback colors if extraction fails
        resolve(['#6366f1', '#f59e0b', '#64748b']);
      };

      img.src = imageDataUrl;
    });
  };

  // Auto-select "Match with Logo" theme when first logo is uploaded
  useEffect(() => {
    if (mainLogoPreview && !selectedColorTheme) {
      setSelectedColorTheme("match-logo");
      extractColorsFromLogo(mainLogoPreview).then(colors => {
        setExtractedLogoColors(colors);
      });
    }
  }, [mainLogoPreview, selectedColorTheme]);

  // Handle color theme selection with auto-extraction for match-logo
  const handleColorThemeSelect = (themeId: string) => {
    setSelectedColorTheme(themeId);

    // Auto-extract colors when "Match with Logo" is selected and logo exists
    if (themeId === "match-logo" && mainLogoPreview) {
      extractColorsFromLogo(mainLogoPreview).then(colors => {
        setExtractedLogoColors(colors);
      });
    }
  };

  const predefinedThemes = [
    {
      id: "match-logo",
      name: "Match with Logo",
      description: "AI will extract colors from your logo",
      colors: extractedLogoColors.length > 0 ? extractedLogoColors : ["#6366f1", "#f59e0b", "#64748b"],
      icon: Wand2
    },
    {
      id: "academic-blue",
      name: "Academic Blue",
      description: "Professional blue with gold accents",
      colors: ["#1e40af", "#f59e0b", "#64748b", "#10b981"]
    },
    {
      id: "professional-green",
      name: "Professional Green",
      description: "Green with orange and neutral tones",
      colors: ["#059669", "#ea580c", "#6b7280"]
    },
    {
      id: "elegant-purple",
      name: "Elegant Purple",
      description: "Purple with pink and teal accents",
      colors: ["#7c3aed", "#ec4899", "#14b8a6", "#64748b"]
    },
    {
      id: "warm-sunset",
      name: "Warm Sunset",
      description: "Orange, red and yellow tones",
      colors: ["#ea580c", "#dc2626", "#fbbf24"]
    },
    {
      id: "royal-navy",
      name: "Royal Navy",
      description: "Navy blue with gold and silver",
      colors: ["#1e3a8a", "#f59e0b", "#9ca3af", "#dc2626"]
    },
    {
      id: "forest-earth",
      name: "Forest Earth",
      description: "Forest green with earth tones",
      colors: ["#065f46", "#92400e", "#f59e0b", "#6b7280"]
    },
    {
      id: "custom",
      name: "Custom Colors",
      description: "Define your own color palette",
      colors: [customPrimaryColor, customAccentColor, "#64748b"],
      icon: Palette
    }
  ];

  const handleMainLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMainLogo(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageDataUrl = e.target?.result as string;
        setMainLogoPreview(imageDataUrl);

        // Auto-extract colors if "Match with Logo" is selected
        if (selectedColorTheme === "match-logo") {
          extractColorsFromLogo(imageDataUrl).then(colors => {
            setExtractedLogoColors(colors);
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdditionalLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remainingSlots = 2 - additionalLogos.length;
    const newLogos = files.slice(0, remainingSlots);
    
    setAdditionalLogos(prev => [...prev, ...newLogos]);
    
    // Generate previews for new logos
    newLogos.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAdditionalLogoPreviews(prev => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeMainLogo = () => {
    setMainLogo(null);
    setMainLogoPreview(null);
  };

  const removeAdditionalLogo = (index: number) => {
    setAdditionalLogos(prev => prev.filter((_, i) => i !== index));
    setAdditionalLogoPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleContinue = async () => {
    setIsLoading(true);
    
    try {
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get selected theme colors
      const selectedTheme = predefinedThemes.find(theme => theme.id === selectedColorTheme);
      const themeColors = selectedTheme ? {
        colors: selectedTheme.colors,
        primary: selectedTheme.colors[0],
        accent: selectedTheme.colors[1],
        neutral: selectedTheme.colors[2] || "#64748b",
        extra1: selectedTheme.colors[3] || null,
        extra2: selectedTheme.colors[4] || null,
        themeName: selectedTheme.name,
        themeId: selectedTheme.id
      } : null;
      
      // Navigate to header/footer setup with branding data
      navigate("/header-footer-setup", {
        state: {
          selectedPackage,
          branding: {
            mainLogo: mainLogoPreview,
            additionalLogos: additionalLogoPreviews,
            colorTheme: themeColors
          }
        }
      });
    } catch (error) {
      console.error("Error processing branding setup:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderLogoPreview = (logoFile: File, logoPreview: string, onRemove: () => void, title: string) => (
    <div className="flex items-start space-x-4 p-4 bg-green-50 border border-green-200 rounded-lg">
      <div className="w-20 h-20 bg-white border border-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
        <img src={logoPreview} alt="Logo preview" className="max-w-full max-h-full object-contain" />
      </div>
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-1">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <p className="font-medium text-green-900">{logoFile.name}</p>
        </div>
        <p className="text-sm text-green-700 mb-2">
          {(logoFile.size / 1024 / 1024).toFixed(2)} MB • {title}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={onRemove}
          className="text-red-600 hover:text-red-800 border-red-200"
        >
          <X className="h-3 w-3 mr-1" />
          Remove
        </Button>
      </div>
    </div>
  );

  const renderUploadArea = (
    title: string,
    description: string,
    onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void,
    inputId: string,
    accept: string = "image/*",
    multiple: boolean = false
  ) => (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-violet-400 transition-colors">
      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <Label htmlFor={inputId} className="cursor-pointer">
        <Button variant="outline" asChild>
          <span>Choose File{multiple ? 's' : ''}</span>
        </Button>
      </Label>
      <Input
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={onUpload}
        className="hidden"
      />
      <p className="text-xs text-gray-500 mt-2">
        Supported formats: PNG, JPG, SVG (Max 5MB)
      </p>
    </div>
  );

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
                onClick={() => navigate("/packages")}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Packages
              </Button>
              <div className="h-6 w-px bg-slate-200"></div>
              <h1 className="text-xl font-semibold text-slate-900">Branding Setup</h1>
              <Badge variant="secondary">
                Package {selectedPackage}: {packageNames[selectedPackage as keyof typeof packageNames]}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Set Up Your Institution's Branding
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Upload your logos and select a color theme to personalize your design templates. 
            This will help us create materials that perfectly match your institution's brand identity.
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
            <div className="w-12 h-px bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-violet-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                2
              </div>
              <span className="ml-2 text-sm font-semibold text-violet-600">Branding Setup</span>
            </div>
            <div className="w-12 h-px bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
                3
              </div>
              <span className="ml-2 text-sm text-gray-400">Header & Footer</span>
            </div>
            <div className="w-12 h-px bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
                4
              </div>
              <span className="ml-2 text-sm text-gray-400">Select Components</span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Main Logo Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span>Primary Institution Logo</span>
                <Badge variant="destructive" className="text-xs">Required</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {mainLogo && mainLogoPreview ? (
                renderLogoPreview(mainLogo, mainLogoPreview, removeMainLogo, "Primary Logo")
              ) : (
                renderUploadArea(
                  "Upload Primary Logo",
                  "This will be your main institutional logo used across all designs",
                  handleMainLogoUpload,
                  "main-logo"
                )
              )}
            </CardContent>
          </Card>

          {/* Additional Logos Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span>Additional Logos for Header</span>
                <Badge variant="secondary" className="text-xs">Optional (Max 2)</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {additionalLogos.length > 0 && (
                <div className="space-y-4 mb-6">
                  {additionalLogos.map((logo, index) => (
                    <div key={index}>
                      {renderLogoPreview(
                        logo, 
                        additionalLogoPreviews[index], 
                        () => removeAdditionalLogo(index), 
                        `Additional Logo ${index + 1}`
                      )}
                    </div>
                  ))}
                </div>
              )}
              
              {additionalLogos.length < 2 && (
                renderUploadArea(
                  `Upload Additional Logo${additionalLogos.length === 0 ? 's' : ''} (${additionalLogos.length}/2)`,
                  "Partner logos, certification badges, or other institutional marks for the header",
                  handleAdditionalLogoUpload,
                  "additional-logos",
                  "image/*",
                  true
                )
              )}
            </CardContent>
          </Card>

          {/* Color Theme Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Palette className="h-5 w-5" />
                <span>Select Color Theme</span>
                <Badge variant="secondary" className="text-xs">Optional</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {predefinedThemes.map((theme) => {
                  const Icon = theme.icon;
                  const isSelected = selectedColorTheme === theme.id;
                  
                  return (
                    <div
                      key={theme.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                        isSelected 
                          ? 'border-violet-500 bg-violet-50' 
                          : 'border-gray-200 hover:border-violet-300 hover:bg-gray-50'
                      }`}
                      onClick={() => handleColorThemeSelect(theme.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex space-x-1 mt-1">
                          {theme.colors.map((color, index) => (
                            <div
                              key={index}
                              className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
                              style={{ backgroundColor: color }}
                            ></div>
                          ))}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-gray-900">{theme.name}</h3>
                            {Icon && <Icon className="h-4 w-4 text-gray-500" />}
                            {isSelected && <CheckCircle className="h-4 w-4 text-violet-600" />}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{theme.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Match with Logo Auto-Extract Button */}
              {selectedColorTheme === 'match-logo' && mainLogoPreview && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-900">
                        {extractedLogoColors.length > 0 ? "Colors extracted from your logo" : "Extract colors from logo"}
                      </p>
                      <p className="text-xs text-blue-700">
                        {extractedLogoColors.length > 0 ? "Colors automatically update when you upload a new logo" : "Click to analyze your logo and extract dominant colors"}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (mainLogoPreview) {
                          extractColorsFromLogo(mainLogoPreview).then(colors => {
                            setExtractedLogoColors(colors);
                          });
                        }
                      }}
                      className="text-blue-600 border-blue-300 hover:bg-blue-100"
                    >
                      <Wand2 className="h-3 w-3 mr-1" />
                      {extractedLogoColors.length > 0 ? "Re-extract" : "Extract Colors"}
                    </Button>
                  </div>
                </div>
              )}

              {/* Custom Color Pickers */}
              {selectedColorTheme === 'custom' && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-4">Custom Color Selection</h4>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-3 block">
                        Custom Color Palette
                      </Label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[customPrimaryColor, customAccentColor, "#64748b"].map((color, index) => {
                          const colorNames = ["Primary", "Accent", "Neutral"];
                          const descriptions = ["Main brand color", "Highlight color", "Text & borders"];
                          return (
                            <div key={index}>
                              <Label className="text-xs text-gray-600 mb-1 block">
                                {colorNames[index]}
                              </Label>
                              <p className="text-xs text-gray-500 mb-2">{descriptions[index]}</p>
                              <div className="flex flex-col space-y-2">
                                <Input
                                  type="color"
                                  value={color}
                                  onChange={(e) => {
                                    if (index === 0) setCustomPrimaryColor(e.target.value);
                                    if (index === 1) setCustomAccentColor(e.target.value);
                                  }}
                                  className="w-full h-12 p-1 border border-gray-300 rounded"
                                  disabled={index > 1}
                                />
                                <Input
                                  type="text"
                                  value={color}
                                  onChange={(e) => {
                                    if (index === 0) setCustomPrimaryColor(e.target.value);
                                    if (index === 1) setCustomAccentColor(e.target.value);
                                  }}
                                  className="text-xs"
                                  disabled={index > 1}
                                  placeholder={color}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-xs text-gray-500 mt-3">
                        Primary and accent colors can be customized. The neutral color is auto-selected for optimal contrast.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-blue-600 text-xs font-bold">i</span>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Branding Guidelines</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Use high-resolution images (minimum 300x300 pixels)</li>
                    <li>• PNG format with transparent background works best</li>
                    <li>• Colors will be applied consistently across all design templates</li>
                    <li>• "Match with Logo" uses AI to extract dominant colors from your logo</li>
                    <li>• You can always update these settings later in the design editor</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center mt-12">
          <Button 
            variant="outline"
            onClick={() => navigate("/packages")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Packages
          </Button>

          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost"
              onClick={() => navigate("/components", { state: { selectedPackage } })}
              className="text-gray-600"
            >
              Skip for Now
            </Button>
            
            <Button
              onClick={handleContinue}
              disabled={!mainLogo || isLoading}
              className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <span>Continue to Header & Footer</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
