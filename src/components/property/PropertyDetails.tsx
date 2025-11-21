import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Wifi, 
  Tv, 
  Car, 
  Wind, 
  Waves,
  UtensilsCrossed,
  Shirt,
  Flame,
  Bed,
  Bath,
  Users,
  ChevronDown
} from "lucide-react";

interface PropertyDetailsProps {
  title?: string;
  location?: string;
  guests?: number;
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  description?: string;
  amenities?: string[];
  sleepingArrangements?: Array<{ room: string; beds: string }>;
  houseRules?: string[];
}

export default function PropertyDetails({
  title = "Stunning Beachfront Villa with Ocean Views",
  location = "Malibu, California",
  guests = 6,
  bedrooms = 3,
  beds = 4,
  bathrooms = 2,
  description = "Escape to this breathtaking beachfront villa where luxury meets tranquility. Wake up to panoramic ocean views, enjoy your morning coffee on the expansive deck, and fall asleep to the sound of waves. This meticulously designed home features floor-to-ceiling windows, a gourmet kitchen, and direct beach access. Perfect for families or groups seeking an unforgettable coastal retreat with modern amenities and timeless elegance.",
  amenities = [
    "Wifi",
    "TV",
    "Free parking",
    "Air conditioning",
    "Pool",
    "Kitchen",
    "Washer",
    "Heating"
  ],
  sleepingArrangements = [
    { room: "Bedroom 1", beds: "1 king bed" },
    { room: "Bedroom 2", beds: "1 queen bed" },
    { room: "Bedroom 3", beds: "2 single beds" }
  ],
  houseRules = [
    "Check-in: After 3:00 PM",
    "Checkout: 11:00 AM",
    "No smoking",
    "No pets",
    "No parties or events",
    "Quiet hours: 10:00 PM - 8:00 AM"
  ]
}: PropertyDetailsProps) {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const truncatedDescription = description.slice(0, 200) + "...";

  const amenityIcons: Record<string, any> = {
    "Wifi": Wifi,
    "TV": Tv,
    "Free parking": Car,
    "Air conditioning": Wind,
    "Pool": Waves,
    "Kitchen": UtensilsCrossed,
    "Washer": Shirt,
    "Heating": Flame
  };

  return (
    <div className="space-y-8 bg-white">
      {/* Property Header */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">{title}</h1>
        <p className="text-gray-600">{location}</p>
        <div className="flex items-center gap-4 mt-3 text-sm">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{guests} guests</span>
          </div>
          <span>·</span>
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span>{bedrooms} bedrooms</span>
          </div>
          <span>·</span>
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span>{beds} beds</span>
          </div>
          <span>·</span>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            <span>{bathrooms} bathrooms</span>
          </div>
        </div>
      </div>

      <Separator />

      {/* Description */}
      <div>
        <h2 className="text-xl font-semibold mb-4">About this place</h2>
        <p className="text-gray-700 leading-relaxed">
          {showFullDescription ? description : truncatedDescription}
        </p>
        {description.length > 200 && (
          <Button
            variant="link"
            className="px-0 font-semibold text-gray-900 underline mt-2"
            onClick={() => setShowFullDescription(!showFullDescription)}
          >
            {showFullDescription ? "Show less" : "Show more"}
            <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${showFullDescription ? "rotate-180" : ""}`} />
          </Button>
        )}
      </div>

      <Separator />

      {/* Sleeping Arrangements */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Where you'll sleep</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sleepingArrangements.map((arrangement, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-xl p-6 hover:border-gray-900 transition-colors"
            >
              <Bed className="h-8 w-8 mb-3" />
              <h3 className="font-semibold mb-1">{arrangement.room}</h3>
              <p className="text-sm text-gray-600">{arrangement.beds}</p>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Amenities */}
      <div>
        <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {amenities.map((amenity, index) => {
            const Icon = amenityIcons[amenity] || Wifi;
            return (
              <div key={index} className="flex items-center gap-3">
                <Icon className="h-6 w-6 text-gray-700" />
                <span className="text-gray-900">{amenity}</span>
              </div>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* House Rules */}
      <div>
        <h2 className="text-xl font-semibold mb-4">House rules</h2>
        <div className="space-y-3">
          {houseRules.map((rule, index) => (
            <div key={index} className="flex items-start gap-2">
              <span className="text-gray-700">{rule}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
