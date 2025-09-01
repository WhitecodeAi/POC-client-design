import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Edit3,
  Eye,
  Download,
  CheckCircle,
  Plus,
  GripVertical,
  LayoutGrid,
  Rows3
} from "lucide-react";

export default function Template() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const selectedPackage = location.state?.selectedPackage || 1;
  const selectedComponents = location.state?.selectedComponents || [];
  const brandingData = location.state?.branding || null;
  const headerFooterData = location.state?.headerFooter || null;
  const packageNames = { 1: "Basic", 2: "Professional", 3: "Enterprise" };

  // Extract color theme or use defaults
  const colorTheme = brandingData?.colorTheme || {
    primary: "#6366f1",
    accent: "#f59e0b",
    neutral: "#64748b",
    colors: ["#6366f1", "#f59e0b", "#64748b"]
  };

  // Utility function to get theme colors with fallbacks
  const getThemeColor = (type: 'primary' | 'accent' | 'neutral' | 'gradient') => {
    const colors = colorTheme.colors || [colorTheme.primary, colorTheme.accent, colorTheme.neutral];

    switch(type) {
      case 'primary': return colors[0] || "#6366f1";
      case 'accent': return colors[1] || "#f59e0b";
      case 'neutral': return colors[2] || "#64748b";
      case 'gradient':
        // Create gradient from primary and accent colors
        return `linear-gradient(to right, ${colors[0] || "#6366f1"}, ${colors[1] || "#f59e0b"})`;
      default: return colors[0] || "#6366f1";
    }
  };

  // Pre-populate sections based on selected components
  const initializeComponents = () => {
    const sectionKeys = ["hero-slider", "about-college", "news-notices", "principal-message"];
    const initialComponents: {[key: string]: string[]} = {};

    if (selectedComponents.length === 0) {
      return {};
    }

    // Always put slider-image in section 1 if selected
    const sliderIndex = selectedComponents.indexOf("slider-image");
    if (sliderIndex !== -1) {
      initialComponents["hero-slider"] = ["slider-image"];
    }

    // Distribute remaining components among other sections
    const remainingComponents = selectedComponents.filter((comp: string) => comp !== "slider-image");
    const availableSections = sliderIndex !== -1 ? sectionKeys.slice(1) : sectionKeys;

    remainingComponents.forEach((component: string, index: number) => {
      const sectionIndex = index % availableSections.length;
      const sectionKey = availableSections[sectionIndex];

      if (!initialComponents[sectionKey]) {
        initialComponents[sectionKey] = [];
      }
      initialComponents[sectionKey].push(component);
    });

    return initialComponents;
  };

  const [sectionComponents, setSectionComponents] = useState<{[key: string]: string[]}>(initializeComponents());
  const [sectionLayouts, setSectionLayouts] = useState<{[key: string]: 'horizontal' | 'vertical'}>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [draggedComponent, setDraggedComponent] = useState<{componentId: string, fromSection: string} | null>(null);
  const [dragOverSection, setDragOverSection] = useState<string | null>(null);

  const componentMap = {
    "slider-image": "Slider Image",
    "principal-message": "Principal's Message", 
    "news-notices": "News and Notices",
    "quick-links": "Quick Links",
    "photo-gallery": "Photo Gallery",
    "about-us": "About Us",
    "academic-programs": "Academic Programs",
    "faculty-staff": "Faculty & Staff",
    "admission-info": "Admission Information",
    "events-calendar": "Events Calendar",
    "testimonials": "Student Testimonials",
    "contact-info": "Contact Information",
    "virtual-tour": "Virtual Tour",
    "achievements": "Achievements & Awards",
    "library-resources": "Library Resources"
  };

  const handleAddComponent = (sectionKey: string) => {
    setActiveSection(sectionKey);
    setIsModalOpen(true);
  };

  const handleComponentSelect = (componentId: string) => {
    if (activeSection) {
      setSectionComponents(prev => ({
        ...prev,
        [activeSection]: prev[activeSection]
          ? [...prev[activeSection].filter(id => id !== componentId), componentId]
          : [componentId]
      }));
    }
    setIsModalOpen(false);
    setActiveSection(null);
  };

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, componentId: string, fromSection: string) => {
    setDraggedComponent({ componentId, fromSection });
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', componentId);
  };

  const handleDragOver = (e: React.DragEvent, sectionKey: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverSection(sectionKey);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Only reset if we're leaving the drop zone completely
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOverSection(null);
    }
  };

  const handleDrop = (e: React.DragEvent, toSection: string) => {
    e.preventDefault();

    if (!draggedComponent || draggedComponent.fromSection === toSection) {
      setDraggedComponent(null);
      setDragOverSection(null);
      return;
    }

    const { componentId, fromSection } = draggedComponent;

    setSectionComponents(prev => {
      const newState = { ...prev };

      // Remove from source section
      if (newState[fromSection]) {
        newState[fromSection] = newState[fromSection].filter(id => id !== componentId);
      }

      // Add to target section
      if (!newState[toSection]) {
        newState[toSection] = [];
      }
      newState[toSection] = [...newState[toSection], componentId];

      return newState;
    });

    setDraggedComponent(null);
    setDragOverSection(null);
  };

  const handleDragEnd = () => {
    setDraggedComponent(null);
    setDragOverSection(null);
  };

  const toggleSectionLayout = (sectionKey: string) => {
    setSectionLayouts(prev => ({
      ...prev,
      [sectionKey]: prev[sectionKey] === 'vertical' ? 'horizontal' : 'vertical'
    }));
  };

  // Header rendering function
  const renderHeader = () => {
    const headerData = headerFooterData?.header;

    if (!headerData) {
      return (
        <div
          className="w-full h-[132px] flex items-center border-2 border-dashed border-gray-300 m-[10px]"
          style={{ backgroundColor: `${getThemeColor('primary')}05` }}
        >
          <div className="pl-[20px]">
            <p className="text-gray-500 text-xs font-normal">Header (Customizable)</p>
          </div>
        </div>
      );
    }

    const backgroundDesign = headerData.backgroundDesign || 'abstract-curves';

    // Generate background styles based on selected design
    const getBackgroundStyle = () => {
      const primary = getThemeColor('primary');
      const accent = getThemeColor('accent');

      switch (backgroundDesign) {
        case 'abstract-curves':
          return {
            background: `
              radial-gradient(circle at 20% 20%, ${primary}20 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, ${accent}15 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, ${primary}10 0%, transparent 50%),
              linear-gradient(135deg, ${primary}05, white)
            `,
            backgroundSize: '600px 600px, 800px 800px, 400px 400px, 100% 100%'
          };
        case 'geometric-waves':
          return {
            background: `
              linear-gradient(45deg, ${primary}08 25%, transparent 25%),
              linear-gradient(-45deg, ${primary}08 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, ${accent}05 75%),
              linear-gradient(-45deg, transparent 75%, ${accent}05 75%),
              linear-gradient(135deg, ${primary}05, white)
            `,
            backgroundSize: '60px 60px, 60px 60px, 60px 60px, 60px 60px, 100% 100%',
            backgroundPosition: '0 0, 0 30px, 30px -30px, -30px 0px'
          };
        case 'subtle-lines':
          return {
            background: `
              repeating-linear-gradient(
                45deg,
                transparent,
                transparent 10px,
                ${primary}05 10px,
                ${primary}05 20px
              ),
              linear-gradient(135deg, ${primary}03, white)
            `
          };
        case 'dots-pattern':
          return {
            background: `
              radial-gradient(circle, ${primary}15 1px, transparent 1px),
              linear-gradient(135deg, ${primary}05, white)
            `,
            backgroundSize: '30px 30px, 100% 100%'
          };
        case 'minimal-gradient':
        default:
          return {
            background: `linear-gradient(135deg, ${primary}10, white)`
          };
      }
    };

    return (
      <div
        className="w-full min-h-[132px] px-8 py-4 m-[10px] border-2 border-dashed border-gray-300 relative overflow-hidden"
        style={{
          ...getBackgroundStyle(),
          borderColor: getThemeColor('primary')
        }}
      >
        <div className="flex items-center justify-between h-full relative z-10">
          {/* Left side - Logo and Institution Name */}
          <div className="flex items-center space-x-4">
            {headerData.showLogo && brandingData?.mainLogo && (
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center overflow-hidden shadow-sm">
                <img src={brandingData.mainLogo} alt="Logo" className="max-w-full max-h-full object-contain" />
              </div>
            )}

            <div className="flex flex-col">
              {headerData.showCollegeName && headerData.collegeName && (
                <h1
                  className="text-2xl font-bold leading-tight"
                  style={{ color: getThemeColor('primary') }}
                >
                  {headerData.collegeName}
                </h1>
              )}
              {headerData.showAccreditation && headerData.accreditation && (
                <p
                  className="text-sm font-medium"
                  style={{ color: getThemeColor('accent') }}
                >
                  {headerData.accreditation}
                </p>
              )}
            </div>
          </div>

          {/* Right side - Contact Information */}
          <div className="flex flex-col space-y-1 text-right">
            {headerData.showAddress && headerData.address && (
              <p className="text-xs text-gray-600 max-w-xs">{headerData.address}</p>
            )}
            <div className="flex flex-col space-y-1">
              {headerData.showPhone && headerData.phoneNumber && (
                <p
                  className="text-sm font-medium"
                  style={{ color: getThemeColor('primary') }}
                >
                  📞 {headerData.phoneNumber}
                </p>
              )}
              {headerData.showEmail && headerData.email && (
                <p
                  className="text-sm"
                  style={{ color: getThemeColor('neutral') }}
                >
                  ✉️ {headerData.email}
                </p>
              )}
              {headerData.showWebsite && headerData.website && (
                <p
                  className="text-sm"
                  style={{ color: getThemeColor('accent') }}
                >
                  🌐 {headerData.website}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Footer rendering function
  const renderFooter = () => {
    const footerData = headerFooterData?.footer;

    if (!footerData) {
      return (
        <div
          className="w-full h-[201px] flex items-center border-2 border-dashed border-gray-300 m-[10px]"
          style={{ backgroundColor: getThemeColor('primary') }}
        >
          <div className="pl-[20px]">
            <p className="text-white text-xs font-normal">Footer (Customizable)</p>
          </div>
        </div>
      );
    }

    return (
      <div
        className="w-full min-h-[201px] px-8 py-6 m-[10px] border-2 border-dashed border-gray-300"
        style={{
          background: `linear-gradient(135deg, ${getThemeColor('primary')}, ${getThemeColor('neutral')})`,
          borderColor: getThemeColor('primary')
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-white">
          {/* Logo and Institution Info */}
          <div className="flex flex-col space-y-3">
            {footerData.showLogo && brandingData?.mainLogo && (
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center overflow-hidden">
                <img src={brandingData.mainLogo} alt="Logo" className="max-w-full max-h-full object-contain" />
              </div>
            )}
            {headerFooterData?.header?.collegeName && (
              <h3 className="text-lg font-bold text-white">
                {headerFooterData.header.collegeName}
              </h3>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3">Quick Links</h4>
            <div className="space-y-2">
              {footerData.quickLinks
                .filter(link => link.enabled && link.name.trim())
                .slice(0, 6)
                .map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    className="block text-xs hover:opacity-80 transition-opacity"
                    style={{ color: `${getThemeColor('accent')}dd` }}
                  >
                    {link.name}
                  </a>
                ))
              }
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3">Contact Us</h4>
            <div className="space-y-2 text-xs">
              {headerFooterData?.header?.address && (
                <p className="opacity-90">📍 {headerFooterData.header.address}</p>
              )}
              {headerFooterData?.header?.phoneNumber && (
                <p className="opacity-90">📞 {headerFooterData.header.phoneNumber}</p>
              )}
              {headerFooterData?.header?.email && (
                <p className="opacity-90">✉️ {headerFooterData.header.email}</p>
              )}
            </div>
          </div>

          {/* Map or Additional Info */}
          <div>
            {footerData.showMap && footerData.mapLocation ? (
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Location</h4>
                <div className="w-full h-20 bg-gray-300 rounded-lg flex items-center justify-center text-gray-600 text-xs">
                  🗺️ Map: {footerData.mapLocation}
                </div>
              </div>
            ) : (
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Follow Us</h4>
                <div className="flex space-x-2">
                  <div className="w-6 h-6 bg-white bg-opacity-20 rounded flex items-center justify-center text-xs">📘</div>
                  <div className="w-6 h-6 bg-white bg-opacity-20 rounded flex items-center justify-center text-xs">🐦</div>
                  <div className="w-6 h-6 bg-white bg-opacity-20 rounded flex items-center justify-center text-xs">📷</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom section with copyright and visitor counter */}
        <div className="mt-6 pt-4 border-t border-white border-opacity-20 flex justify-between items-center text-xs">
          <div>
            {footerData.showCopyright && footerData.copyrightText ? (
              <p className="opacity-80">{footerData.copyrightText}</p>
            ) : (
              <p className="opacity-80">© 2024 {headerFooterData?.header?.collegeName || 'Institution'}. All rights reserved.</p>
            )}
          </div>
          {footerData.showVisitorCounter && (
            <div className="flex items-center space-x-2">
              <span className="opacity-80">👥 Visitors:</span>
              <span
                className="font-bold"
                style={{ color: getThemeColor('accent') }}
              >
                {Math.floor(Math.random() * 100000) + 50000}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const handlePreview = () => {
    // Create preview data to pass to the new tab
    const previewData = {
      selectedPackage,
      selectedComponents,
      brandingData,
      sectionComponents,
      sectionLayouts,
      getThemeColor,
      componentMap
    };

    // Create the preview HTML content
    const previewHTML = generatePreviewHTML(previewData);

    // Create a blob URL for the HTML content
    const blob = new Blob([previewHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    // Open preview in new tab
    const previewTab = window.open(url, '_blank');

    // Clean up the blob URL after a short delay
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  };

  const generatePreviewHTML = (data: any) => {
    // Helper function to render header for preview
    const renderPreviewHeader = () => {
      const headerData = headerFooterData?.header;
      const colors = data.brandingData?.colorTheme?.colors || ["#6366f1", "#f59e0b", "#64748b"];
      const primary = colors[0] || "#6366f1";
      const accent = colors[1] || "#f59e0b";
      const neutral = colors[2] || "#64748b";

      if (!headerData) {
        return `<div style="width: 100%; height: 132px; background: ${primary}05; display: flex; align-items: center; padding: 0 20px; border: 2px dashed ${primary};">
          <p style="color: #6b7280; font-size: 0.75rem;">Header (Customizable)</p>
        </div>`;
      }

      const backgroundDesign = headerData.backgroundDesign || 'abstract-curves';

      // Generate background styles based on selected design
      const getBackgroundStyle = () => {
        switch (backgroundDesign) {
          case 'abstract-curves':
            return `
              background:
                radial-gradient(circle at 20% 20%, ${primary}20 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, ${accent}15 0%, transparent 50%),
                radial-gradient(circle at 40% 40%, ${primary}10 0%, transparent 50%),
                linear-gradient(135deg, ${primary}05, white);
              background-size: 600px 600px, 800px 800px, 400px 400px, 100% 100%;
            `;
          case 'geometric-waves':
            return `
              background:
                linear-gradient(45deg, ${primary}08 25%, transparent 25%),
                linear-gradient(-45deg, ${primary}08 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, ${accent}05 75%),
                linear-gradient(-45deg, transparent 75%, ${accent}05 75%),
                linear-gradient(135deg, ${primary}05, white);
              background-size: 60px 60px, 60px 60px, 60px 60px, 60px 60px, 100% 100%;
              background-position: 0 0, 0 30px, 30px -30px, -30px 0px;
            `;
          case 'subtle-lines':
            return `
              background:
                repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 10px,
                  ${primary}05 10px,
                  ${primary}05 20px
                ),
                linear-gradient(135deg, ${primary}03, white);
            `;
          case 'dots-pattern':
            return `
              background:
                radial-gradient(circle, ${primary}15 1px, transparent 1px),
                linear-gradient(135deg, ${primary}05, white);
              background-size: 30px 30px, 100% 100%;
            `;
          case 'minimal-gradient':
          default:
            return `background: linear-gradient(135deg, ${primary}10, white);`;
        }
      };

      return `
        <div style="width: 100%; min-height: 132px; padding: 1rem 2rem; border: 2px dashed ${primary}; position: relative; overflow: hidden; ${getBackgroundStyle()}">
          <div style="display: flex; align-items: center; justify-content: space-between; height: 100%; position: relative; z-index: 10;">
            <div style="display: flex; align-items: center; gap: 1rem;">
              ${headerData.showLogo && data.brandingData?.mainLogo ?
                `<div style="width: 4rem; height: 4rem; background: white; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                  <img src="${data.brandingData.mainLogo}" alt="Logo" style="max-width: 100%; max-height: 100%; object-fit: contain;" />
                </div>` : ''
              }
              <div style="display: flex; flex-direction: column;">
                ${headerData.showCollegeName && headerData.collegeName ?
                  `<h1 style="font-size: 1.5rem; font-weight: bold; line-height: 1.2; color: ${primary}; margin: 0;">${headerData.collegeName}</h1>` : ''
                }
                ${headerData.showAccreditation && headerData.accreditation ?
                  `<p style="font-size: 0.875rem; font-weight: 500; color: ${accent}; margin: 0;">${headerData.accreditation}</p>` : ''
                }
              </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.25rem; text-align: right;">
              ${headerData.showAddress && headerData.address ?
                `<p style="font-size: 0.75rem; color: #6b7280; max-width: 16rem; margin: 0;">${headerData.address}</p>` : ''
              }
              ${headerData.showPhone && headerData.phoneNumber ?
                `<p style="font-size: 0.875rem; font-weight: 500; color: ${primary}; margin: 0;">📞 ${headerData.phoneNumber}</p>` : ''
              }
              ${headerData.showEmail && headerData.email ?
                `<p style="font-size: 0.875rem; color: ${neutral}; margin: 0;">✉️ ${headerData.email}</p>` : ''
              }
              ${headerData.showWebsite && headerData.website ?
                `<p style="font-size: 0.875rem; color: ${accent}; margin: 0;">🌐 ${headerData.website}</p>` : ''
              }
            </div>
          </div>
        </div>
      `;
    };

    // Helper function to render footer for preview
    const renderPreviewFooter = () => {
      const footerData = headerFooterData?.footer;
      const colors = data.brandingData?.colorTheme?.colors || ["#6366f1", "#f59e0b", "#64748b"];
      const primary = colors[0] || "#6366f1";
      const accent = colors[1] || "#f59e0b";
      const neutral = colors[2] || "#64748b";

      if (!footerData) {
        return `<div style="width: 100%; height: 201px; background: ${primary}; display: flex; align-items: center; padding: 0 20px; border: 2px dashed ${primary};">
          <p style="color: white; font-size: 0.75rem;">Footer (Customizable)</p>
        </div>`;
      }

      const enabledLinks = footerData.quickLinks.filter(link => link.enabled && link.name.trim()).slice(0, 6);

      return `
        <div style="width: 100%; min-height: 201px; padding: 1.5rem 2rem; background: linear-gradient(135deg, ${primary}, ${neutral}); border: 2px dashed ${primary};">
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; color: white; margin-bottom: 1.5rem;">
            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
              ${footerData.showLogo && data.brandingData?.mainLogo ?
                `<div style="width: 4rem; height: 4rem; background: white; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                  <img src="${data.brandingData.mainLogo}" alt="Logo" style="max-width: 100%; max-height: 100%; object-fit: contain;" />
                </div>` : ''
              }
              ${headerFooterData?.header?.collegeName ?
                `<h3 style="font-size: 1.125rem; font-weight: bold; color: white; margin: 0;">${headerFooterData.header.collegeName}</h3>` : ''
              }
            </div>
            <div>
              <h4 style="font-size: 0.875rem; font-weight: bold; color: white; margin: 0 0 0.75rem 0;">Quick Links</h4>
              ${enabledLinks.map(link =>
                `<a href="${link.url}" style="display: block; font-size: 0.75rem; color: ${accent}dd; text-decoration: none; margin-bottom: 0.5rem;">${link.name}</a>`
              ).join('')}
            </div>
            <div>
              <h4 style="font-size: 0.875rem; font-weight: bold; color: white; margin: 0 0 0.75rem 0;">Contact Us</h4>
              ${headerFooterData?.header?.address ?
                `<p style="font-size: 0.75rem; opacity: 0.9; margin: 0 0 0.5rem 0;">📍 ${headerFooterData.header.address}</p>` : ''
              }
              ${headerFooterData?.header?.phoneNumber ?
                `<p style="font-size: 0.75rem; opacity: 0.9; margin: 0 0 0.5rem 0;">📞 ${headerFooterData.header.phoneNumber}</p>` : ''
              }
              ${headerFooterData?.header?.email ?
                `<p style="font-size: 0.75rem; opacity: 0.9; margin: 0 0 0.5rem 0;">✉️ ${headerFooterData.header.email}</p>` : ''
              }
            </div>
            <div>
              ${footerData.showMap && footerData.mapLocation ?
                `<div>
                  <h4 style="font-size: 0.875rem; font-weight: bold; color: white; margin: 0 0 0.75rem 0;">Location</h4>
                  <div style="width: 100%; height: 5rem; background: #d1d5db; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; color: #6b7280; font-size: 0.75rem;">
                    ����️ Map: ${footerData.mapLocation}
                  </div>
                </div>` :
                `<div>
                  <h4 style="font-size: 0.875rem; font-weight: bold; color: white; margin: 0 0 0.75rem 0;">Follow Us</h4>
                  <div style="display: flex; gap: 0.5rem;">
                    <div style="width: 1.5rem; height: 1.5rem; background: rgba(255,255,255,0.2); border-radius: 0.25rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem;">📘</div>
                    <div style="width: 1.5rem; height: 1.5rem; background: rgba(255,255,255,0.2); border-radius: 0.25rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem;">🐦</div>
                    <div style="width: 1.5rem; height: 1.5rem; background: rgba(255,255,255,0.2); border-radius: 0.25rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem;">📷</div>
                  </div>
                </div>`
              }
            </div>
          </div>
          <div style="padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.2); display: flex; justify-content: space-between; align-items: center; font-size: 0.75rem;">
            <div>
              <p style="opacity: 0.8; margin: 0;">
                ${footerData.showCopyright && footerData.copyrightText ?
                  footerData.copyrightText :
                  `© 2024 ${headerFooterData?.header?.collegeName || 'Institution'}. All rights reserved.`
                }
              </p>
            </div>
            ${footerData.showVisitorCounter ?
              `<div style="display: flex; align-items: center; gap: 0.5rem;">
                <span style="opacity: 0.8;">👥 Visitors:</span>
                <span style="font-weight: bold; color: ${accent};">${Math.floor(Math.random() * 100000) + 50000}</span>
              </div>` : ''
            }
          </div>
        </div>
      `;
    };

    // Helper function to render component content for preview
    const renderPreviewComponent = (componentId: string) => {
      const colors = data.brandingData?.colorTheme?.colors || ["#6366f1", "#f59e0b", "#64748b"];
      const primary = colors[0] || "#6366f1";
      const accent = colors[1] || "#f59e0b";
      const neutral = colors[2] || "#64748b";
      const gradient = `linear-gradient(to right, ${primary}, ${accent})`;

      switch(componentId) {
        case 'slider-image':
          return `
            <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; background: ${gradient};">
              <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.3);"></div>
              <div style="position: relative; text-align: center; color: white; z-index: 10; padding: 0 2rem;">
                <h1 style="font-size: 3rem; font-weight: bold; margin-bottom: 1rem;">Welcome to Our Institution</h1>
                <p style="font-size: 1.25rem; margin-bottom: 1.5rem; opacity: 0.9;">Excellence in Education, Innovation in Learning</p>
                <button style="background: white; color: ${primary}; font-size: 1.125rem; padding: 0.75rem 2rem; font-weight: 600; border: none; border-radius: 0.375rem; cursor: pointer; transition: all 0.2s; transform: scale(1);">
                  Explore Programs
                </button>
              </div>
              <div style="position: absolute; bottom: 1.5rem; left: 50%; transform: translateX(-50%); display: flex; gap: 0.75rem;">
                <div style="width: 0.75rem; height: 0.75rem; border-radius: 50%; background-color: ${primary};"></div>
                <div style="width: 0.75rem; height: 0.75rem; border-radius: 50%; background-color: rgba(255,255,255,0.5);"></div>
                <div style="width: 0.75rem; height: 0.75rem; border-radius: 50%; background-color: rgba(255,255,255,0.5);"></div>
              </div>
            </div>
          `;
        case 'principal-message':
          return `
            <div style="width: 100%; height: 100%; padding: 2rem; background: linear-gradient(135deg, #f9fafb, white); border-radius: 0.5rem;">
              <div style="display: flex; align-items: flex-start; gap: 1.5rem;">
                <div style="width: 6rem; height: 8rem; background-color: ${primary}; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; color: white; font-weight: 500; font-size: 0.75rem;">
                  Principal Photo
                </div>
                <div style="flex: 1;">
                  <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 0.75rem; color: ${primary};">Message from the Principal</h2>
                  <p style="color: #374151; font-size: 1rem; line-height: 1.6; margin-bottom: 1rem;">
                    "Welcome to our esteemed institution where we nurture minds, inspire creativity,
                    and build the leaders of tomorrow. Our commitment to academic excellence and
                    holistic development ensures every student reaches their full potential."
                  </p>
                  <div style="border-left: 4px solid ${accent}; padding-left: 1rem; padding-top: 0.5rem; padding-bottom: 0.5rem;">
                    <p style="font-weight: bold; font-size: 1.125rem; color: ${primary};">Dr. Sarah Johnson</p>
                    <p style="font-size: 0.875rem; font-weight: 500; color: ${accent};">Principal</p>
                  </div>
                </div>
              </div>
            </div>
          `;
        case 'about-us':
          return `
            <div style="width: 100%; height: 100%; padding: 2rem; background: linear-gradient(135deg, white, #f9fafb); border-radius: 0.5rem; border: 1px solid ${primary}20;">
              <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem; color: ${primary};">About Our College</h2>
              <p style="color: #374151; font-size: 1rem; line-height: 1.6; margin-bottom: 1rem;">
                Established in 1985, our institution has been a beacon of educational excellence for over three decades.
                We are committed to providing quality education that combines academic rigor with practical application.
              </p>
              <p style="color: #374151; font-size: 1rem; line-height: 1.6; margin-bottom: 1.5rem;">
                Our state-of-the-art facilities, experienced faculty, and innovative teaching methods create an
                environment where students can thrive and achieve their academic goals.
              </p>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; text-align: center;">
                <div style="padding: 1rem; border-radius: 0.5rem; background-color: ${primary}10;">
                  <div style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.25rem; color: ${primary};">5000+</div>
                  <div style="font-size: 0.875rem; font-weight: 500; color: ${neutral};">Students</div>
                </div>
                <div style="padding: 1rem; border-radius: 0.5rem; background-color: ${accent}10;">
                  <div style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.25rem; color: ${accent};">200+</div>
                  <div style="font-size: 0.875rem; font-weight: 500; color: ${neutral};">Faculty</div>
                </div>
                <div style="padding: 1rem; border-radius: 0.5rem; background-color: ${primary}10;">
                  <div style="font-size: 1.875rem; font-weight: bold; margin-bottom: 0.25rem; color: ${primary};">50+</div>
                  <div style="font-size: 0.875rem; font-weight: 500; color: ${neutral};">Programs</div>
                </div>
              </div>
            </div>
          `;
        case 'news-notices':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: linear-gradient(to bottom, #f9fafb, white); border-radius: 0.5rem;">
              <h2 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 1rem; color: ${primary};">Latest News & Notices</h2>
              <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                <div style="background: white; padding: 1rem; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); border-left: 4px solid ${primary};">
                  <div style="font-size: 0.75rem; font-weight: bold; margin-bottom: 0.5rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; color: ${primary}; background-color: ${primary}15;">ANNOUNCEMENT</div>
                  <div style="font-size: 1rem; font-weight: 600; color: #111827; margin-bottom: 0.5rem;">New Academic Session 2024-25</div>
                  <div style="font-size: 0.875rem; color: #6b7280;">March 15, 2024</div>
                </div>
                <div style="background: white; padding: 1rem; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); border-left: 4px solid ${accent};">
                  <div style="font-size: 0.75rem; font-weight: bold; margin-bottom: 0.5rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; color: ${accent}; background-color: ${accent}15;">NEWS</div>
                  <div style="font-size: 1rem; font-weight: 600; color: #111827; margin-bottom: 0.5rem;">Annual Sports Day Results</div>
                  <div style="font-size: 0.875rem; color: #6b7280;">March 10, 2024</div>
                </div>
                <div style="background: white; padding: 1rem; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); border-left: 4px solid ${neutral};">
                  <div style="font-size: 0.75rem; font-weight: bold; margin-bottom: 0.5rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; color: ${neutral}; background-color: ${neutral}15;">NOTICE</div>
                  <div style="font-size: 1rem; font-weight: 600; color: #111827; margin-bottom: 0.5rem;">Scholarship Applications Open</div>
                  <div style="font-size: 0.875rem; color: #6b7280;">March 5, 2024</div>
                </div>
              </div>
            </div>
          `;
        case 'quick-links':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: white; border-radius: 0.5rem;">
              <h2 style="font-size: 1.125rem; font-weight: bold; color: #111827; margin-bottom: 1rem;">Quick Links</h2>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem;">
                <button style="padding: 0.75rem; text-align: left; border-radius: 0.5rem; border: 1px solid ${primary}; background-color: ${primary}10; cursor: pointer; transition: all 0.2s;">
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.125rem;">📚</span>
                    <span style="font-size: 0.875rem; font-weight: 500; color: #111827;">Admissions</span>
                  </div>
                </button>
                <button style="padding: 0.75rem; text-align: left; border-radius: 0.5rem; border: 1px solid ${primary}; background-color: ${primary}10; cursor: pointer; transition: all 0.2s;">
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.125rem;">📅</span>
                    <span style="font-size: 0.875rem; font-weight: 500; color: #111827;">Academic Calendar</span>
                  </div>
                </button>
                <button style="padding: 0.75rem; text-align: left; border-radius: 0.5rem; border: 1px solid ${primary}; background-color: ${primary}10; cursor: pointer; transition: all 0.2s;">
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.125rem;">👨‍🎓</span>
                    <span style="font-size: 0.875rem; font-weight: 500; color: #111827;">Student Portal</span>
                  </div>
                </button>
                <button style="padding: 0.75rem; text-align: left; border-radius: 0.5rem; border: 1px solid ${primary}; background-color: ${primary}10; cursor: pointer; transition: all 0.2s;">
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.125rem;">👩‍🏫</span>
                    <span style="font-size: 0.875rem; font-weight: 500; color: #111827;">Faculty Portal</span>
                  </div>
                </button>
                <button style="padding: 0.75rem; text-align: left; border-radius: 0.5rem; border: 1px solid ${primary}; background-color: ${primary}10; cursor: pointer; transition: all 0.2s;">
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.125rem;">📖</span>
                    <span style="font-size: 0.875rem; font-weight: 500; color: #111827;">Library</span>
                  </div>
                </button>
                <button style="padding: 0.75rem; text-align: left; border-radius: 0.5rem; border: 1px solid ${primary}; background-color: ${primary}10; cursor: pointer; transition: all 0.2s;">
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.125rem;">💼</span>
                    <span style="font-size: 0.875rem; font-weight: 500; color: #111827;">Career Services</span>
                  </div>
                </button>
              </div>
            </div>
          `;
        case 'photo-gallery':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: #f9fafb; border-radius: 0.5rem;">
              <h2 style="font-size: 1.125rem; font-weight: bold; color: #111827; margin-bottom: 1rem;">Photo Gallery</h2>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; margin-bottom: 1rem;">
                <div style="aspect-ratio: 1; background: #d1d5db; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #6b7280; cursor: pointer; transition: opacity 0.2s;">Campus 1</div>
                <div style="aspect-ratio: 1; background: #d1d5db; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #6b7280; cursor: pointer; transition: opacity 0.2s;">Campus 2</div>
                <div style="aspect-ratio: 1; background: #d1d5db; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #6b7280; cursor: pointer; transition: opacity 0.2s;">Campus 3</div>
                <div style="aspect-ratio: 1; background: #d1d5db; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #6b7280; cursor: pointer; transition: opacity 0.2s;">Campus 4</div>
                <div style="aspect-ratio: 1; background: #d1d5db; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #6b7280; cursor: pointer; transition: opacity 0.2s;">Campus 5</div>
                <div style="aspect-ratio: 1; background: #d1d5db; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; color: #6b7280; cursor: pointer; transition: opacity 0.2s;">Campus 6</div>
              </div>
              <div style="text-align: center;">
                <button style="background-color: ${primary}; color: white; font-size: 0.875rem; padding: 0.5rem 1rem; border: none; border-radius: 0.375rem; cursor: pointer;">
                  View All Photos
                </button>
              </div>
            </div>
          `;
        case 'academic-programs':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: white; border-radius: 0.5rem;">
              <h2 style="font-size: 1.125rem; font-weight: bold; color: #111827; margin-bottom: 1rem;">Academic Programs</h2>
              <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                <div style="border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 1rem; transition: box-shadow 0.2s;">
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem; margin-bottom: 0.5rem;">Bachelor of Computer Science</h3>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; color: ${primary}; background-color: ${primary}20;">Undergraduate</span>
                    <span style="font-size: 0.75rem; color: #6b7280;">4 years</span>
                  </div>
                </div>
                <div style="border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 1rem; transition: box-shadow 0.2s;">
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem; margin-bottom: 0.5rem;">Master of Business Administration</h3>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; color: ${primary}; background-color: ${primary}20;">Postgraduate</span>
                    <span style="font-size: 0.75rem; color: #6b7280;">2 years</span>
                  </div>
                </div>
                <div style="border: 1px solid #e5e7eb; border-radius: 0.5rem; padding: 1rem; transition: box-shadow 0.2s;">
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem; margin-bottom: 0.5rem;">Bachelor of Arts</h3>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.25rem; color: ${primary}; background-color: ${primary}20;">Undergraduate</span>
                    <span style="font-size: 0.75rem; color: #6b7280;">3 years</span>
                  </div>
                </div>
              </div>
            </div>
          `;
        case 'events-calendar':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: #f9fafb; border-radius: 0.5rem;">
              <h2 style="font-size: 1.125rem; font-weight: bold; color: #111827; margin-bottom: 1rem;">Upcoming Events</h2>
              <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                <div style="background: white; border-radius: 0.5rem; padding: 1rem; border-left: 4px solid ${accent};">
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem; margin-bottom: 0.5rem;">Annual Sports Meet</h3>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 0.75rem; color: #6b7280;">March 25, 2024</span>
                    <span style="font-size: 0.75rem; font-weight: 500; color: ${accent};">9:00 AM</span>
                  </div>
                </div>
                <div style="background: white; border-radius: 0.5rem; padding: 1rem; border-left: 4px solid ${accent};">
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem; margin-bottom: 0.5rem;">Science Exhibition</h3>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 0.75rem; color: #6b7280;">April 2, 2024</span>
                    <span style="font-size: 0.75rem; font-weight: 500; color: ${accent};">10:30 AM</span>
                  </div>
                </div>
                <div style="background: white; border-radius: 0.5rem; padding: 1rem; border-left: 4px solid ${accent};">
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem; margin-bottom: 0.5rem;">Cultural Festival</h3>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 0.75rem; color: #6b7280;">April 15, 2024</span>
                    <span style="font-size: 0.75rem; font-weight: 500; color: ${accent};">6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          `;
        case 'faculty-staff':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: white; border-radius: 0.5rem;">
              <h2 style="font-size: 1.125rem; font-weight: bold; color: ${primary}; margin-bottom: 1rem;">Faculty & Staff</h2>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                <div style="text-align: center; padding: 1rem; border-radius: 0.5rem; border: 1px solid #e5e7eb;">
                  <div style="width: 4rem; height: 4rem; background: ${primary}; border-radius: 50%; margin: 0 auto 0.5rem; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">JD</div>
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem;">Dr. John Doe</h3>
                  <p style="font-size: 0.75rem; color: ${accent}; margin-top: 0.25rem;">Computer Science</p>
                </div>
                <div style="text-align: center; padding: 1rem; border-radius: 0.5rem; border: 1px solid #e5e7eb;">
                  <div style="width: 4rem; height: 4rem; background: ${primary}; border-radius: 50%; margin: 0 auto 0.5rem; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">JS</div>
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem;">Dr. Jane Smith</h3>
                  <p style="font-size: 0.75rem; color: ${accent}; margin-top: 0.25rem;">Mathematics</p>
                </div>
                <div style="text-align: center; padding: 1rem; border-radius: 0.5rem; border: 1px solid #e5e7eb;">
                  <div style="width: 4rem; height: 4rem; background: ${primary}; border-radius: 50%; margin: 0 auto 0.5rem; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">MB</div>
                  <h3 style="font-weight: 600; color: #111827; font-size: 0.875rem;">Prof. Mike Brown</h3>
                  <p style="font-size: 0.75rem; color: ${accent}; margin-top: 0.25rem;">Physics</p>
                </div>
              </div>
            </div>
          `;
        case 'contact-info':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: linear-gradient(135deg, #f9fafb, white); border-radius: 0.5rem;">
              <h2 style="font-size: 1.125rem; font-weight: bold; color: ${primary}; margin-bottom: 1rem;">Contact Information</h2>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: white; border-radius: 0.5rem; border: 1px solid #e5e7eb;">
                  <div style="width: 2.5rem; height: 2.5rem; background: ${primary}10; border-radius: 0.375rem; display: flex; align-items: center; justify-content: center;">📍</div>
                  <div>
                    <p style="font-weight: 600; font-size: 0.875rem; color: #111827;">Address</p>
                    <p style="font-size: 0.75rem; color: #6b7280;">123 Education St, Learning City</p>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: white; border-radius: 0.5rem; border: 1px solid #e5e7eb;">
                  <div style="width: 2.5rem; height: 2.5rem; background: ${accent}10; border-radius: 0.375rem; display: flex; align-items: center; justify-content: center;">📞</div>
                  <div>
                    <p style="font-weight: 600; font-size: 0.875rem; color: #111827;">Phone</p>
                    <p style="font-size: 0.75rem; color: #6b7280;">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: white; border-radius: 0.5rem; border: 1px solid #e5e7eb;">
                  <div style="width: 2.5rem; height: 2.5rem; background: ${primary}10; border-radius: 0.375rem; display: flex; align-items: center; justify-content: center;">✉️</div>
                  <div>
                    <p style="font-weight: 600; font-size: 0.875rem; color: #111827;">Email</p>
                    <p style="font-size: 0.75rem; color: #6b7280;">info@college.edu</p>
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: white; border-radius: 0.5rem; border: 1px solid #e5e7eb;">
                  <div style="width: 2.5rem; height: 2.5rem; background: ${accent}10; border-radius: 0.375rem; display: flex; align-items: center; justify-content: center;">🌐</div>
                  <div>
                    <p style="font-weight: 600; font-size: 0.875rem; color: #111827;">Website</p>
                    <p style="font-size: 0.75rem; color: #6b7280;">www.college.edu</p>
                  </div>
                </div>
              </div>
            </div>
          `;
        case 'admission-info':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: white; border-radius: 0.5rem; border: 1px solid #e5e7eb;">
              <h2 style="font-size: 1.125rem; font-weight: bold; color: ${primary}; margin-bottom: 1rem;">Admission Information</h2>
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div style="padding: 1rem; background: ${primary}05; border-radius: 0.5rem; border-left: 4px solid ${primary};">
                  <h3 style="font-weight: 600; color: ${primary}; font-size: 1rem; margin-bottom: 0.5rem;">Application Deadline</h3>
                  <p style="color: #374151; font-size: 0.875rem;">Applications for 2024-25 academic year close on April 30, 2024</p>
                </div>
                <div style="padding: 1rem; background: ${accent}05; border-radius: 0.5rem; border-left: 4px solid ${accent};">
                  <h3 style="font-weight: 600; color: ${accent}; font-size: 1rem; margin-bottom: 0.5rem;">Entrance Exam</h3>
                  <p style="color: #374151; font-size: 0.875rem;">Entrance examination scheduled for May 15, 2024</p>
                </div>
                <div style="text-align: center; margin-top: 0.5rem;">
                  <button style="background: ${primary}; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 0.375rem; font-weight: 600; cursor: pointer;">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          `;
        case 'testimonials':
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: #f9fafb; border-radius: 0.5rem;">
              <h2 style="font-size: 1.125rem; font-weight: bold; color: ${primary}; margin-bottom: 1rem;">Student Testimonials</h2>
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div style="background: white; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid ${primary};">
                  <p style="color: #374151; font-style: italic; margin-bottom: 0.75rem;">"This college has provided me with exceptional education and opportunities that shaped my career."</p>
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <div style="width: 2rem; height: 2rem; background: ${primary}; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 0.75rem;">AS</div>
                    <div>
                      <p style="font-weight: 600; color: #111827; font-size: 0.875rem;">Alex Smith</p>
                      <p style="color: ${accent}; font-size: 0.75rem;">Class of 2023</p>
                    </div>
                  </div>
                </div>
                <div style="background: white; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid ${accent};">
                  <p style="color: #374151; font-style: italic; margin-bottom: 0.75rem;">"The faculty here are incredibly supportive and the campus facilities are world-class."</p>
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <div style="width: 2rem; height: 2rem; background: ${accent}; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 0.75rem;">MJ</div>
                    <div>
                      <p style="font-weight: 600; color: #111827; font-size: 0.875rem;">Maria Johnson</p>
                      <p style="color: ${primary}; font-size: 0.75rem;">Class of 2022</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `;
        default:
          return `
            <div style="width: 100%; height: 100%; padding: 1.5rem; background: #f3f4f6; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center;">
              <div style="text-align: center;">
                <div style="font-size: 1.125rem; font-weight: 600; color: #111827; margin-bottom: 0.5rem;">
                  ${data.componentMap[componentId] || componentId}
                </div>
                <div style="font-size: 0.875rem; color: #6b7280;">Component content</div>
              </div>
            </div>
          `;
      }
    };

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Website Preview</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f8fafc; }
          .preview-container { max-width: 1440px; margin: 0 auto; background: white; }
          .section { margin: 10px; }
          .header { width: 100%; height: 132px; background: white; display: flex; align-items: center; border: 2px solid #e5e7eb; padding-left: 20px; }
          .menu { width: 100%; height: 45px; background: #2F2F2F; display: flex; align-items: center; border: 2px solid #e5e7eb; padding-left: 20px; color: #9ca3af; }
          .hero { width: 100%; height: 554px; }
          .content-row { width: 100%; display: flex; }
          .about { width: 805px; height: 467px; }
          .news { width: 418px; height: 467px; }
          .principal { width: 100%; height: 467px; }
          .footer { width: 100%; height: 201px; background: #232323; display: flex; align-items: center; border: 2px solid #e5e7eb; padding-left: 20px; color: #9ca3af; }
          .multiple-components { gap: 1rem; }
          .multiple-components.horizontal { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); }
          .multiple-components.vertical { display: flex; flex-direction: column; }
        </style>
      </head>
      <body>
        <div class="preview-container">
          <!-- Header -->
          <div class="section">
            ${renderPreviewHeader()}
          </div>

          <!-- Menu -->
          <div class="section" style="background: linear-gradient(to right, ${data.brandingData?.colorTheme?.colors?.[0] || "#6366f1"}, ${data.brandingData?.colorTheme?.colors?.[2] || "#64748b"}); height: 45px; display: flex; align-items: center; padding-left: 20px; gap: 1.5rem;">
            <span style="color: white; font-size: 0.875rem; font-weight: 500;">🏠 Home</span>
            <span style="color: white; font-size: 0.875rem; opacity: 0.8;">📚 Academics</span>
            <span style="color: white; font-size: 0.875rem; opacity: 0.8;">��� Admissions</span>
            <span style="color: white; font-size: 0.875rem; opacity: 0.8;">📰 News</span>
            <span style="color: white; font-size: 0.875rem; opacity: 0.8;">📞 Contact</span>
          </div>

          <!-- Hero Section -->
          <div class="section hero">
            ${data.sectionComponents['hero-slider'] ?
              data.sectionComponents['hero-slider'].length === 1 ?
                renderPreviewComponent(data.sectionComponents['hero-slider'][0]) :
                `<div class="multiple-components ${data.sectionLayouts['hero-slider'] || 'horizontal'}" style="height: 100%; padding: 1rem;">
                  ${data.sectionComponents['hero-slider'].map((comp: string) =>
                    `<div style="background: #f9fafb; border-radius: 0.5rem; overflow: hidden;">
                      ${renderPreviewComponent(comp)}
                    </div>`
                  ).join('')}
                </div>` :
              '<div style="height: 100%; display: flex; align-items: center; justify-content: center; color: #9ca3af;">No component</div>'
            }
          </div>

          <!-- Content Row -->
          <div class="content-row">
            <!-- About Section -->
            <div class="section about">
              ${data.sectionComponents['about-college'] ?
                data.sectionComponents['about-college'].length === 1 ?
                  renderPreviewComponent(data.sectionComponents['about-college'][0]) :
                  `<div class="multiple-components ${data.sectionLayouts['about-college'] || 'horizontal'}" style="height: 100%; padding: 1rem;">
                    ${data.sectionComponents['about-college'].map((comp: string) =>
                      `<div style="background: #f9fafb; border-radius: 0.5rem; overflow: hidden;">
                        ${renderPreviewComponent(comp)}
                      </div>`
                    ).join('')}
                  </div>` :
                '<div style="height: 100%; display: flex; align-items: center; justify-content: center; color: #9ca3af; padding: 1rem;">No component</div>'
              }
            </div>

            <!-- News Section -->
            <div class="section news">
              ${data.sectionComponents['news-notices'] ?
                data.sectionComponents['news-notices'].length === 1 ?
                  renderPreviewComponent(data.sectionComponents['news-notices'][0]) :
                  `<div class="multiple-components ${data.sectionLayouts['news-notices'] || 'horizontal'}" style="height: 100%; padding: 1rem;">
                    ${data.sectionComponents['news-notices'].map((comp: string) =>
                      `<div style="background: #f9fafb; border-radius: 0.5rem; overflow: hidden;">
                        ${renderPreviewComponent(comp)}
                      </div>`
                    ).join('')}
                  </div>` :
                '<div style="height: 100%; display: flex; align-items: center; justify-content: center; color: #9ca3af; padding: 1rem;">No component</div>'
              }
            </div>
          </div>

          <!-- Principal Section -->
          <div class="section principal">
            ${data.sectionComponents['principal-message'] ?
              data.sectionComponents['principal-message'].length === 1 ?
                renderPreviewComponent(data.sectionComponents['principal-message'][0]) :
                `<div class="multiple-components ${data.sectionLayouts['principal-message'] || 'horizontal'}" style="height: 100%; padding: 1rem;">
                  ${data.sectionComponents['principal-message'].map((comp: string) =>
                    `<div style="background: #f9fafb; border-radius: 0.5rem; overflow: hidden;">
                      ${renderPreviewComponent(comp)}
                    </div>`
                  ).join('')}
                </div>` :
              '<div style="height: 100%; display: flex; align-items: center; justify-content: center; color: #9ca3af; padding: 1rem;">No component</div>'
            }
          </div>

          <!-- Footer -->
          <div class="section">
            ${renderPreviewFooter()}
          </div>
        </div>
      </body>
      </html>
    `;
  };

  const renderComponentContent = (componentId: string) => {
    switch(componentId) {
      case 'slider-image':
        return (
          <div
            className="w-full h-full flex items-center justify-center relative overflow-hidden"
            style={{ background: getThemeColor('gradient') }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
            <div className="relative text-center text-white z-10 px-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Our Institution</h1>
              <p className="text-xl mb-6 opacity-90">Excellence in Education, Innovation in Learning</p>
              <Button
                className="bg-white hover:bg-gray-100 text-lg px-8 py-3 font-semibold transition-all transform hover:scale-105"
                style={{ color: getThemeColor('primary') }}
              >
                Explore Programs
              </Button>
            </div>
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getThemeColor('primary') }}
              ></div>
              <div className="w-3 h-3 bg-white bg-opacity-50 rounded-full"></div>
              <div className="w-3 h-3 bg-white bg-opacity-50 rounded-full"></div>
            </div>
          </div>
        );

      case 'principal-message':
        return (
          <div className="w-full h-full p-8 bg-gradient-to-br from-gray-50 to-white rounded-lg">
            <div className="flex items-start space-x-6">
              <div
                className="w-24 h-32 rounded-lg flex items-center justify-center text-xs text-white font-medium"
                style={{ backgroundColor: getThemeColor('primary') }}
              >
                Principal Photo
              </div>
              <div className="flex-1">
                <h2
                  className="text-2xl font-bold mb-3"
                  style={{ color: getThemeColor('primary') }}
                >Message from the Principal</h2>
                <p className="text-gray-700 text-base leading-relaxed mb-4">
                  "Welcome to our esteemed institution where we nurture minds, inspire creativity,
                  and build the leaders of tomorrow. Our commitment to academic excellence and
                  holistic development ensures every student reaches their full potential."
                </p>
                <div
                  className="border-l-4 pl-4 py-2"
                  style={{ borderColor: getThemeColor('accent') }}
                >
                  <p
                    className="font-bold text-lg"
                    style={{ color: getThemeColor('primary') }}
                  >Dr. Sarah Johnson</p>
                  <p
                    className="text-sm font-medium"
                    style={{ color: getThemeColor('accent') }}
                  >Principal</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'about-us':
        return (
          <div className="w-full h-full p-8 bg-gradient-to-br from-white to-gray-50 rounded-lg border" style={{ borderColor: `${getThemeColor('primary')}20` }}>
            <h2
              className="text-2xl font-bold mb-4"
              style={{ color: getThemeColor('primary') }}
            >About Our College</h2>
            <p className="text-gray-700 text-base leading-relaxed mb-4">
              Established in 1985, our institution has been a beacon of educational excellence for over three decades.
              We are committed to providing quality education that combines academic rigor with practical application.
            </p>
            <p className="text-gray-700 text-base leading-relaxed mb-6">
              Our state-of-the-art facilities, experienced faculty, and innovative teaching methods create an
              environment where students can thrive and achieve their academic goals.
            </p>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div className="p-4 rounded-lg" style={{ backgroundColor: `${getThemeColor('primary')}10` }}>
                <div
                  className="text-3xl font-bold mb-1"
                  style={{ color: getThemeColor('primary') }}
                >5000+</div>
                <div className="text-sm font-medium" style={{ color: getThemeColor('neutral') }}>Students</div>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: `${getThemeColor('accent')}10` }}>
                <div
                  className="text-3xl font-bold mb-1"
                  style={{ color: getThemeColor('accent') }}
                >200+</div>
                <div className="text-sm font-medium" style={{ color: getThemeColor('neutral') }}>Faculty</div>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: `${getThemeColor('primary')}10` }}>
                <div
                  className="text-3xl font-bold mb-1"
                  style={{ color: getThemeColor('primary') }}
                >50+</div>
                <div className="text-sm font-medium" style={{ color: getThemeColor('neutral') }}>Programs</div>
              </div>
            </div>
          </div>
        );

      case 'news-notices':
        return (
          <div className="w-full h-full p-6 bg-gradient-to-b from-gray-50 to-white rounded-lg">
            <h2
              className="text-xl font-bold mb-4"
              style={{ color: getThemeColor('primary') }}
            >Latest News & Notices</h2>
            <div className="space-y-3">
              <div
                className="bg-white p-4 rounded-lg shadow-sm border-l-4 hover:shadow-md transition-shadow"
                style={{ borderColor: getThemeColor('primary') }}
              >
                <div
                  className="text-xs font-bold mb-2 px-2 py-1 rounded"
                  style={{
                    color: getThemeColor('primary'),
                    backgroundColor: `${getThemeColor('primary')}15`
                  }}
                >ANNOUNCEMENT</div>
                <div className="text-base font-semibold text-gray-900 mb-2">New Academic Session 2024-25</div>
                <div className="text-sm text-gray-600">March 15, 2024</div>
              </div>
              <div
                className="bg-white p-4 rounded-lg shadow-sm border-l-4 hover:shadow-md transition-shadow"
                style={{ borderColor: getThemeColor('accent') }}
              >
                <div
                  className="text-xs font-bold mb-2 px-2 py-1 rounded"
                  style={{
                    color: getThemeColor('accent'),
                    backgroundColor: `${getThemeColor('accent')}15`
                  }}
                >NEWS</div>
                <div className="text-base font-semibold text-gray-900 mb-2">Annual Sports Day Results</div>
                <div className="text-sm text-gray-600">March 10, 2024</div>
              </div>
              <div
                className="bg-white p-4 rounded-lg shadow-sm border-l-4 hover:shadow-md transition-shadow"
                style={{ borderColor: getThemeColor('neutral') }}
              >
                <div
                  className="text-xs font-bold mb-2 px-2 py-1 rounded"
                  style={{
                    color: getThemeColor('neutral'),
                    backgroundColor: `${getThemeColor('neutral')}15`
                  }}
                >NOTICE</div>
                <div className="text-base font-semibold text-gray-900 mb-2">Scholarship Applications Open</div>
                <div className="text-sm text-gray-600">March 5, 2024</div>
              </div>
            </div>
          </div>
        );

      case 'quick-links':
        return (
          <div className="w-full h-full p-6 bg-white rounded-lg">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { title: "Admissions", icon: "📚" },
                { title: "Academic Calendar", icon: "📅" },
                { title: "Student Portal", icon: "👨‍🎓" },
                { title: "Faculty Portal", icon: "👩‍🏫" },
                { title: "Library", icon: "📖" },
                { title: "Career Services", icon: "💼" }
              ].map((link, index) => (
                <button
                  key={index}
                  className="p-3 text-left rounded-lg border transition-colors hover:shadow-md"
                  style={{
                    borderColor: getThemeColor('primary'),
                    backgroundColor: `${getThemeColor('primary')}10`
                  }}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{link.icon}</span>
                    <span className="text-sm font-medium text-gray-900">{link.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'photo-gallery':
        return (
          <div className="w-full h-full p-6 bg-gray-50 rounded-lg">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Photo Gallery</h2>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <div
                  key={num}
                  className="aspect-square bg-gray-300 rounded-lg flex items-center justify-center text-xs text-gray-600 hover:opacity-80 transition-opacity cursor-pointer"
                >
                  Campus {num}
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <Button
                size="sm"
                style={{ backgroundColor: getThemeColor('primary'), color: 'white' }}
              >
                View All Photos
              </Button>
            </div>
          </div>
        );

      case 'academic-programs':
        return (
          <div className="w-full h-full p-6 bg-white rounded-lg">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Academic Programs</h2>
            <div className="space-y-3">
              {[
                { name: "Bachelor of Computer Science", duration: "4 years", type: "Undergraduate" },
                { name: "Master of Business Administration", duration: "2 years", type: "Postgraduate" },
                { name: "Bachelor of Arts", duration: "3 years", type: "Undergraduate" }
              ].map((program, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h3 className="font-semibold text-gray-900 text-sm">{program.name}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <span
                      className="text-xs px-2 py-1 rounded"
                      style={{
                        backgroundColor: `${getThemeColor('primary')}20`,
                        color: getThemeColor('primary')
                      }}
                    >
                      {program.type}
                    </span>
                    <span className="text-xs text-gray-500">{program.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'events-calendar':
        return (
          <div className="w-full h-full p-6 bg-gray-50 rounded-lg">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Upcoming Events</h2>
            <div className="space-y-3">
              {[
                { title: "Annual Sports Meet", date: "March 25, 2024", time: "9:00 AM" },
                { title: "Science Exhibition", date: "April 2, 2024", time: "10:30 AM" },
                { title: "Cultural Festival", date: "April 15, 2024", time: "6:00 PM" }
              ].map((event, index) => (
                <div key={index} className="bg-white rounded-lg p-4 border-l-4" style={{ borderColor: getThemeColor('accent') }}>
                  <h3 className="font-semibold text-gray-900 text-sm">{event.title}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-600">{event.date}</span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: getThemeColor('accent') }}
                    >
                      {event.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-full p-6 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 mb-2">
                {componentMap[componentId as keyof typeof componentMap]}
              </div>
              <div className="text-sm text-gray-600">Component content will appear here</div>
            </div>
          </div>
        );
    }
  };

  const renderSection = (sectionKey: string, sectionLabel: string, className: string) => {
    const components = sectionComponents[sectionKey] || [];
    const hasComponents = components.length > 0;
    const isDragOver = dragOverSection === sectionKey;
    const isDragging = draggedComponent !== null;
    const layout = sectionLayouts[sectionKey] || 'horizontal';
    const isMultipleComponents = components.length > 1;

    return (
      <div
        className={`${className} bg-white transition-all duration-200 border-2 border-dashed m-[10px] relative ${
          isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300'
        } ${isDragging ? 'border-opacity-60' : ''}`}
        onDragOver={(e) => handleDragOver(e, sectionKey)}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, sectionKey)}
      >
        {hasComponents ? (
          <>
            {/* Component Content */}
            <div className={`w-full h-full ${
              components.length === 1 && components[0] === 'slider-image' ? '' : 'p-4'
            }`}>
              {components.length === 1 ? (
                <div
                  className="relative group w-full h-full"
                  draggable
                  onDragStart={(e) => handleDragStart(e, components[0], sectionKey)}
                  onDragEnd={handleDragEnd}
                >
                  {/* Drag Handle */}
                  <div className="absolute top-2 right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity cursor-move bg-white/90 rounded p-1 shadow-sm">
                    <GripVertical className="h-4 w-4 text-gray-500" />
                  </div>
                  {renderComponentContent(components[0])}
                </div>
              ) : (
                <div
                  className={`gap-4 h-full ${
                    layout === 'vertical'
                      ? 'flex flex-col'
                      : 'grid'
                  }`}
                  style={layout === 'horizontal' ? { gridTemplateColumns: `repeat(${Math.min(components.length, 2)}, 1fr)` } : {}}
                >
                  {components.map((componentId, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-lg overflow-hidden relative group"
                      draggable
                      onDragStart={(e) => handleDragStart(e, componentId, sectionKey)}
                      onDragEnd={handleDragEnd}
                    >
                      {/* Drag Handle */}
                      <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity cursor-move bg-white/90 rounded p-1 shadow-sm">
                        <GripVertical className="h-3 w-3 text-gray-500" />
                      </div>
                      {renderComponentContent(componentId)}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Section Label & Controls Overlay */}
            <div className="absolute top-2 left-2 right-2 flex justify-between items-start pointer-events-none">
              <div className="bg-white/90 backdrop-blur-sm rounded px-2 py-1">
                <p className="text-gray-500 text-xs font-normal">
                  {sectionLabel} {components.length > 1 && `(${components.length} components)`}
                </p>
              </div>
              <div className="flex space-x-2 pointer-events-auto">
                {/* Layout Toggle for Multiple Components */}
                {isMultipleComponents && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleSectionLayout(sectionKey)}
                    className="bg-white/90 backdrop-blur-sm text-xs h-7 border-gray-300 text-gray-600 hover:bg-gray-50"
                    title={layout === 'horizontal' ? 'Switch to vertical layout' : 'Switch to horizontal layout'}
                  >
                    {layout === 'horizontal' ? <Rows3 className="h-3 w-3" /> : <LayoutGrid className="h-3 w-3" />}
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleAddComponent(sectionKey)}
                  className="bg-white/90 backdrop-blur-sm text-xs h-7 border-gray-300 text-gray-600 hover:bg-gray-50"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Change
                </Button>
              </div>
            </div>

            {/* Drop indicator */}
            {isDragOver && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="bg-blue-100 border-2 border-dashed border-blue-400 rounded-lg p-4">
                  <p className="text-blue-600 text-sm font-medium">Drop component here</p>
                </div>
              </div>
            )}
          </>
        ) : (
          <div
            className="pl-[20px] flex items-center justify-between h-full pr-[20px]"
          >
            <div className="flex flex-col">
              <p className="text-gray-500 text-xs font-normal mb-2">
                {sectionLabel}
              </p>
              <p className="text-gray-400 text-xs">
                {isDragOver ? 'Drop component here' : 'No component added'}
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handleAddComponent(sectionKey)}
              className="flex items-center space-x-2 text-xs border-gray-300 text-gray-600 hover:bg-gray-50"
            >
              <Plus className="h-3 w-3" />
              <span>Add</span>
            </Button>

            {/* Drop indicator for empty sections */}
            {isDragOver && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="bg-blue-100 border-2 border-dashed border-blue-400 rounded-lg p-8">
                  <p className="text-blue-600 text-sm font-medium">Drop component here</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Control Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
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
              <h1 className="text-xl font-semibold text-slate-900">Homepage Template</h1>
              <Badge variant="secondary">
                Package {selectedPackage}: {packageNames[selectedPackage as keyof typeof packageNames]}
              </Badge>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" onClick={handlePreview}>
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                size="sm"
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
                onClick={() => navigate("/design", { state: { selectedPackage, selectedComponents, branding: brandingData } })}
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Customize Design
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Template Layout */}
      <div className="w-full max-w-[1440px] mx-auto bg-white">
        {/* Header Section */}
        {renderHeader()}

        {/* Menu Section */}
        <div
          className="w-full h-[45px] flex items-center border-2 border-dashed border-gray-300 m-[10px]"
          style={{
            background: `linear-gradient(to right, ${getThemeColor('primary')}, ${getThemeColor('neutral')})`,
            borderColor: getThemeColor('primary')
          }}
        >
          <div className="pl-[20px] flex items-center space-x-6">
            <span className="text-white text-sm font-medium">🏠 Home</span>
            <span className="text-white text-sm opacity-80">📚 Academics</span>
            <span className="text-white text-sm opacity-80">👥 Admissions</span>
            <span className="text-white text-sm opacity-80">📰 News</span>
            <span className="text-white text-sm opacity-80">📞 Contact</span>
          </div>
        </div>

        {/* Hero Slider Section */}
        {renderSection("hero-slider", "Section 1", "w-full h-[554px] flex items-center")}

        {/* Content Row - About College & News */}
        <div className="w-full flex">
          {/* About College - Left Side */}
          {renderSection("about-college", "Section 2", "w-[805px] h-[467px] flex items-center")}

          {/* News & Notices - Right Side */}
          {renderSection("news-notices", "Section 3", "w-[418px] h-[467px] flex items-center")}
        </div>

        {/* Principal's Message Section */}
        {renderSection("principal-message", "Section 4", "w-full h-[467px] flex items-center")}

        {/* Footer Section */}
        {renderFooter()}
      </div>

      {/* Component Selection Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Select Component</DialogTitle>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
            {selectedComponents.length > 0 ? (
              selectedComponents.map((componentId: string) => {
                const usedInSections = Object.entries(sectionComponents)
                  .filter(([, components]) => components.includes(componentId))
                  .map(([sectionKey]) => sectionKey);
                const isUsed = usedInSections.length > 0;

                return (
                  <Card
                    key={componentId}
                    className={`cursor-pointer hover:shadow-md transition-all duration-200 ${
                      isUsed ? 'bg-green-50 border-green-200' : 'hover:bg-slate-50'
                    }`}
                    onClick={() => handleComponentSelect(componentId)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-slate-900">
                            {componentMap[componentId as keyof typeof componentMap] || componentId}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">
                            {isUsed ? `Used in ${usedInSections.length} section(s)` : 'Click to add'}
                          </p>
                        </div>
                        {isUsed && <CheckCircle className="h-4 w-4 text-green-500" />}
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <div className="col-span-2 text-center py-12">
                <p className="text-slate-500 mb-4">No components available</p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setIsModalOpen(false);
                    navigate("/components", { state: { selectedPackage } });
                  }}
                >
                  Select Components First
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Status Panel */}
      {Object.keys(sectionComponents).some(key => sectionComponents[key].length > 0) && (
        <div className="fixed bottom-4 right-4 bg-white border border-slate-200 rounded-lg shadow-lg p-4 max-w-sm">
          <h3 className="font-semibold text-slate-900 mb-2">Template Layout:</h3>
          <div className="space-y-1">
            {Object.entries(sectionComponents).map(([sectionKey, components]) => {
              const sectionNames: {[key: string]: string} = {
                'hero-slider': 'Section 1',
                'about-college': 'Section 2',
                'news-notices': 'Section 3',
                'principal-message': 'Section 4'
              };

              if (components.length === 0) return null;

              return (
                <div key={sectionKey} className="text-sm">
                  <div className="font-medium text-slate-700 mb-1">{sectionNames[sectionKey]}:</div>
                  {components.map((componentId, index) => (
                    <div key={index} className="flex items-center space-x-2 ml-2 mb-1">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span className="text-slate-600 text-xs">
                        {componentMap[componentId as keyof typeof componentMap]}
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
