import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Download,
  Eye,
  Save
} from "lucide-react";

export default function Design() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPackage = location.state?.selectedPackage || 1;
  const selectedComponents = location.state?.selectedComponents || [];
  const packageNames = { 1: "Basic", 2: "Professional", 3: "Enterprise" };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/components", { state: { selectedPackage } })}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Components
              </Button>
              <div className="h-6 w-px bg-slate-200"></div>
              <h1 className="text-xl font-semibold text-slate-900">Design Studio</h1>
              <Badge variant="secondary">Package {selectedPackage}: {packageNames[selectedPackage as keyof typeof packageNames]}</Badge>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-violet-600 to-indigo-600">
                <Save className="h-4 w-4 mr-2" />
                Save Design
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Template Selection */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Choose Your Template
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Select a template layout for your institution's homepage
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Template 1 */}
          <div className="border-2 border-slate-200 rounded-lg overflow-hidden hover:border-violet-400 cursor-pointer transition-colors group">
            <div className="p-4 bg-white border-b">
              <h3 className="text-lg font-semibold text-slate-900">Template 1</h3>
              <p className="text-sm text-slate-600">Classic institutional layout</p>
            </div>
            <div className="bg-white scale-50 origin-top-left transform" style={{ width: '200%', height: '200%' }}>
              <div className="w-full max-w-[720px] mx-auto bg-white">

                {/* Header Section */}
                <div className="w-full h-[66px] bg-white flex items-center">
                  <div className="pl-[30px]">
                    <h1 className="text-black font-inter text-[14px] font-normal leading-normal">
                      Header
                    </h1>
                  </div>
                </div>

                {/* Menu Section */}
                <div className="w-full h-[22px] bg-[#2F2F2F] flex items-center">
                  <div className="pl-[30px]">
                    <h2 className="text-white font-inter text-[14px] font-normal leading-normal">
                      Menu
                    </h2>
                  </div>
                </div>

                {/* Hero Slider Section */}
                <div className="w-full h-[277px] bg-[#E1E1E1] flex items-center">
                  <div className="pl-[30px]">
                    {selectedComponents.some((comp: string) => comp.toLowerCase().includes('slider') || comp.toLowerCase().includes('image')) ? (
                      <div className="flex flex-col">
                        <h2 className="text-black font-inter text-[14px] font-normal leading-normal mb-2">
                          ✓ Slider Image Component
                        </h2>
                        <div className="w-[300px] h-[120px] bg-gradient-to-r from-blue-100 to-purple-100 rounded border-2 border-dashed border-blue-300 flex items-center justify-center">
                          <span className="text-blue-600 text-xs font-medium">Hero Slider Content</span>
                        </div>
                      </div>
                    ) : (
                      <h2 className="text-black font-inter text-[14px] font-normal leading-normal">
                        Hero Slider
                      </h2>
                    )}
                  </div>
                </div>

                {/* Content Row - About College & News */}
                <div className="w-full flex">
                  {/* About College - Left Side */}
                  <div className="w-[402px] h-[233px] bg-[#D9D9D9] flex items-center ml-[37px]">
                    <div className="pl-[17px]">
                      {selectedComponents.some((comp: string) => comp.toLowerCase().includes('about')) ? (
                        <div className="flex flex-col">
                          <h2 className="text-black font-inter text-[14px] font-normal leading-normal mb-2">
                            ✓ About Us Component
                          </h2>
                          <div className="w-[300px] h-[80px] bg-gradient-to-r from-green-100 to-blue-100 rounded border-2 border-dashed border-green-300 flex items-center justify-center">
                            <span className="text-green-600 text-xs font-medium">About College Content</span>
                          </div>
                        </div>
                      ) : (
                        <h2 className="text-black font-inter text-[14px] font-normal leading-normal">
                          About College
                        </h2>
                      )}
                    </div>
                  </div>

                  {/* News & Notices - Right Side */}
                  <div className="w-[209px] h-[233px] bg-[#D9D9D9] flex items-center ml-[33px]">
                    <div className="pl-[17px]">
                      {selectedComponents.some((comp: string) => comp.toLowerCase().includes('news') || comp.toLowerCase().includes('notice')) ? (
                        <div className="flex flex-col">
                          <h2 className="text-black font-inter text-[14px] font-normal leading-normal mb-2">
                            ✓ News and Notices
                          </h2>
                          <div className="w-[150px] h-[80px] bg-gradient-to-r from-orange-100 to-red-100 rounded border-2 border-dashed border-orange-300 flex items-center justify-center">
                            <span className="text-orange-600 text-xs font-medium">News Content</span>
                          </div>
                        </div>
                      ) : (
                        <h2 className="text-black font-inter text-[14px] font-normal leading-normal">
                          News & Notices
                        </h2>
                      )}
                    </div>
                  </div>
                </div>

                {/* Principal's Message Section */}
                <div className="w-full h-[233px] bg-[#D9D9D9] flex items-center">
                  <div className="pl-[54px]">
                    <h2 className="text-black font-inter text-[14px] font-normal leading-normal">
                      Principal's Message
                    </h2>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="w-full h-[100px] bg-[#232323] flex items-center">
                  <div className="pl-[55px]">
                    <h2 className="text-white font-inter text-[14px] font-normal leading-normal">
                      Footer
                    </h2>
                  </div>
                </div>

              </div>
            </div>
            <div className="p-4 bg-slate-50 group-hover:bg-violet-50 transition-colors">
              <Button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700">
                Select Template 1
              </Button>
            </div>
          </div>

          {/* Template 2 */}
          <div className="border-2 border-slate-200 rounded-lg overflow-hidden hover:border-violet-400 cursor-pointer transition-colors group">
            <div className="p-4 bg-white border-b">
              <h3 className="text-lg font-semibold text-slate-900">Template 2</h3>
              <p className="text-sm text-slate-600">Modern institutional design</p>
            </div>
            <div className="bg-white scale-50 origin-top-left transform" style={{ width: '200%', height: '200%' }}>
              <div className="w-full max-w-[720px] mx-auto bg-white">

                {/* Header Section */}
                <div className="w-full h-[66px] bg-white flex items-center">
                  <div className="pl-[30px]">
                    <h1 className="text-black font-inter text-[14px] font-normal leading-normal">
                      Header
                    </h1>
                  </div>
                </div>

                {/* Menu Section */}
                <div className="w-full h-[22px] bg-[#2F2F2F] flex items-center">
                  <div className="pl-[30px]">
                    <h2 className="text-white font-inter text-[14px] font-normal leading-normal">
                      Menu
                    </h2>
                  </div>
                </div>

                {/* Hero Slider Section */}
                <div className="w-full h-[277px] bg-[#E1E1E1] flex items-center">
                  <div className="pl-[30px]">
                    {selectedComponents.some((comp: string) => comp.toLowerCase().includes('slider') || comp.toLowerCase().includes('image')) ? (
                      <div className="flex flex-col">
                        <h2 className="text-black font-inter text-[14px] font-normal leading-normal mb-2">
                          ✓ Slider Image Component
                        </h2>
                        <div className="w-[300px] h-[120px] bg-gradient-to-r from-blue-100 to-purple-100 rounded border-2 border-dashed border-blue-300 flex items-center justify-center">
                          <span className="text-blue-600 text-xs font-medium">Hero Slider Content</span>
                        </div>
                      </div>
                    ) : (
                      <h2 className="text-black font-inter text-[14px] font-normal leading-normal">
                        Hero Slider
                      </h2>
                    )}
                  </div>
                </div>

                {/* Content Row - About College & News */}
                <div className="w-full flex">
                  {/* About College - Left Side */}
                  <div className="w-[402px] h-[233px] bg-[#D9D9D9] flex items-center ml-[37px]">
                    <div className="pl-[17px]">
                      {selectedComponents.some((comp: string) => comp.toLowerCase().includes('about')) ? (
                        <div className="flex flex-col">
                          <h2 className="text-black font-inter text-[14px] font-normal leading-normal mb-2">
                            ✓ About Us Component
                          </h2>
                          <div className="w-[300px] h-[80px] bg-gradient-to-r from-green-100 to-blue-100 rounded border-2 border-dashed border-green-300 flex items-center justify-center">
                            <span className="text-green-600 text-xs font-medium">About College Content</span>
                          </div>
                        </div>
                      ) : (
                        <h2 className="text-black font-inter text-[14px] font-normal leading-normal">
                          About College
                        </h2>
                      )}
                    </div>
                  </div>

                  {/* News & Notices - Right Side */}
                  <div className="w-[209px] h-[233px] bg-[#D9D9D9] flex items-center ml-[33px]">
                    <div className="pl-[17px]">
                      {selectedComponents.some((comp: string) => comp.toLowerCase().includes('news') || comp.toLowerCase().includes('notice')) ? (
                        <div className="flex flex-col">
                          <h2 className="text-black font-inter text-[14px] font-normal leading-normal mb-2">
                            ✓ News and Notices
                          </h2>
                          <div className="w-[150px] h-[80px] bg-gradient-to-r from-orange-100 to-red-100 rounded border-2 border-dashed border-orange-300 flex items-center justify-center">
                            <span className="text-orange-600 text-xs font-medium">News Content</span>
                          </div>
                        </div>
                      ) : (
                        <h2 className="text-black font-inter text-[14px] font-normal leading-normal">
                          News & Notices
                        </h2>
                      )}
                    </div>
                  </div>
                </div>

                {/* Principal's Message Section */}
                <div className="w-full h-[233px] bg-[#D9D9D9] flex items-center">
                  <div className="pl-[54px]">
                    <h2 className="text-black font-inter text-[14px] font-normal leading-normal">
                      Principal's Message
                    </h2>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="w-full h-[100px] bg-[#232323] flex items-center">
                  <div className="pl-[55px]">
                    <h2 className="text-white font-inter text-[14px] font-normal leading-normal">
                      Footer
                    </h2>
                  </div>
                </div>

              </div>
            </div>
            <div className="p-4 bg-slate-50 group-hover:bg-violet-50 transition-colors">
              <Button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700">
                Select Template 2
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Components Info */}
      {selectedComponents.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-white border border-slate-200 rounded-lg shadow-lg p-4 max-w-sm">
          <h3 className="font-semibold text-slate-900 mb-2">Selected Components:</h3>
          <div className="flex flex-wrap gap-1">
            {selectedComponents.map((componentId: string) => (
              <Badge key={componentId} variant="secondary" className="text-xs">
                {componentId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
