import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Calendar, 
  Users, 
  Star,
  TrendingUp,
  Shield,
  Award,
  Heart
} from "lucide-react";

interface DeepDiveSection {
  title: string;
  content: string;
  icon?: React.ReactNode;
  stats?: Array<{ label: string; value: string }>;
}

interface DeepDiveProps {
  title?: string;
  subtitle?: string;
  sections?: DeepDiveSection[];
  highlights?: string[];
  rating?: number;
  reviewCount?: number;
}

export default function DeepDive({
  title = "Property Deep Dive",
  subtitle = "Everything you need to know about this exceptional property",
  sections = [
    {
      title: "Location & Neighborhood",
      content: "Nestled in one of the most sought-after coastal areas, this property offers unparalleled access to pristine beaches, world-class dining, and vibrant local culture. The neighborhood is known for its safety, walkability, and stunning natural beauty. Within minutes, you'll find artisan coffee shops, farmers markets, and scenic hiking trails.",
      icon: <MapPin className="h-5 w-5" />,
      stats: [
        { label: "Beach Access", value: "2 min walk" },
        { label: "Restaurants", value: "15+ nearby" },
        { label: "Safety Score", value: "9.5/10" }
      ]
    },
    {
      title: "Property History & Value",
      content: "This property has been meticulously maintained and recently renovated with premium materials and modern amenities. The current owners have invested significantly in upgrades including a new HVAC system, smart home technology, and luxury finishes throughout. The property has consistently received 5-star reviews and maintains a 95% occupancy rate.",
      icon: <TrendingUp className="h-5 w-5" />,
      stats: [
        { label: "Year Built", value: "2018" },
        { label: "Last Renovated", value: "2023" },
        { label: "Occupancy Rate", value: "95%" }
      ]
    },
    {
      title: "Host Commitment",
      content: "Our Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests. They maintain a 4.8+ average rating, have a low cancellation rate, and respond to inquiries within an hour. This property is managed by a team dedicated to ensuring your comfort and satisfaction throughout your stay.",
      icon: <Award className="h-5 w-5" />,
      stats: [
        { label: "Response Time", value: "< 1 hour" },
        { label: "Host Since", value: "2019" },
        { label: "Superhost", value: "Yes" }
      ]
    },
    {
      title: "Safety & Security",
      content: "Your safety is our top priority. This property features 24/7 security monitoring, smoke and carbon monoxide detectors, a first aid kit, and a fire extinguisher. The building has secure entry systems and well-lit common areas. Emergency contact information is provided, and our team is available around the clock for any concerns.",
      icon: <Shield className="h-5 w-5" />,
      stats: [
        { label: "Security", value: "24/7" },
        { label: "Safety Rating", value: "Excellent" },
        { label: "Emergency Support", value: "Always Available" }
      ]
    }
  ],
  highlights = [
    "Verified property with professional photos",
    "Flexible cancellation policy",
    "Self check-in with smart lock",
    "Professionally cleaned between stays",
    "Guest favorite - Top 5% of properties"
  ],
  rating = 4.9,
  reviewCount = 127
}: DeepDiveProps) {
  const [expandedSections, setExpandedSections] = useState<number[]>([0]);

  const toggleSection = (index: number) => {
    setExpandedSections(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-[#FF385C] hover:bg-[#E31C5F] text-white">
            Deep Dive
          </Badge>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-[#FF385C] text-[#FF385C]" />
            <span className="font-semibold">{rating}</span>
            <span className="text-gray-600">({reviewCount} reviews)</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <p className="text-gray-600">{subtitle}</p>
      </div>

      <Separator />

      {/* Highlights */}
      <Card className="p-6 bg-gray-50 border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="h-5 w-5 text-[#FF385C]" />
          <h3 className="font-semibold text-lg">Why Guests Love This Place</h3>
        </div>
        <ul className="space-y-2">
          {highlights.map((highlight, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-[#FF385C] mt-1">•</span>
              <span className="text-gray-700">{highlight}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Expandable Sections */}
      <div className="space-y-4">
        {sections.map((section, index) => (
          <Card key={index} className="overflow-hidden border-gray-200 bg-white">
            <button
              onClick={() => toggleSection(index)}
              className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
                  {section.icon}
                </div>
                <h3 className="font-semibold text-lg text-left">{section.title}</h3>
              </div>
              {expandedSections.includes(index) ? (
                <ChevronUp className="h-5 w-5 text-gray-600" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-600" />
              )}
            </button>

            {expandedSections.includes(index) && (
              <div className="px-6 pb-6 space-y-4">
                <p className="text-gray-700 leading-relaxed">{section.content}</p>
                
                {section.stats && section.stats.length > 0 && (
                  <>
                    <Separator />
                    <div className="grid grid-cols-3 gap-4">
                      {section.stats.map((stat, statIndex) => (
                        <div key={statIndex} className="text-center">
                          <div className="font-bold text-lg text-gray-900">{stat.value}</div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <Card className="p-6 bg-gradient-to-r from-gray-50 to-white border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-1">Ready to book?</h3>
            <p className="text-gray-600 text-sm">This property won't last long at this price</p>
          </div>
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F] text-white font-semibold px-6">
            Check Availability
          </Button>
        </div>
      </Card>
    </div>
  );
}
