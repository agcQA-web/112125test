import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Star, Shield, MessageCircle } from "lucide-react";

interface HostProfileProps {
  name?: string;
  avatarUrl?: string;
  joinDate?: string;
  reviewCount?: number;
  rating?: number;
  responseRate?: number;
  responseTime?: string;
  isSuperhost?: boolean;
  bio?: string;
}

export default function HostProfile({
  name = "Sarah Johnson",
  avatarUrl = "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  joinDate = "Joined in March 2019",
  reviewCount = 128,
  rating = 4.95,
  responseRate = 100,
  responseTime = "within an hour",
  isSuperhost = true,
  bio = "I'm a passionate host who loves sharing my beautiful home with travelers from around the world. When I'm not hosting, you can find me surfing or exploring local hiking trails."
}: HostProfileProps) {
  return (
    <Card className="p-6 shadow-lg border-gray-200 bg-white">
      <div className="flex items-start gap-4 mb-6">
        <Avatar className="h-16 w-16">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-1">Hosted by {name}</h2>
          <p className="text-gray-600 text-sm">{joinDate}</p>
        </div>
      </div>

      {/* Host Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <div className="flex items-center gap-1 mb-1">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold">{reviewCount}</span>
          </div>
          <p className="text-xs text-gray-600">Reviews</p>
        </div>
        <div>
          <div className="flex items-center gap-1 mb-1">
            <span className="font-semibold">{rating}</span>
            <Star className="h-4 w-4 fill-current" />
          </div>
          <p className="text-xs text-gray-600">Rating</p>
        </div>
        {isSuperhost && (
          <div>
            <div className="flex items-center gap-1 mb-1">
              <Shield className="h-4 w-4" />
              <span className="font-semibold text-sm">Superhost</span>
            </div>
            <p className="text-xs text-gray-600">Verified</p>
          </div>
        )}
      </div>

      <Separator className="mb-6" />

      {/* Host Bio */}
      <p className="text-gray-700 mb-6 leading-relaxed">{bio}</p>

      <Separator className="mb-6" />

      {/* Response Info */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-700">Response rate:</span>
          <span className="font-semibold">{responseRate}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-700">Response time:</span>
          <span className="font-semibold">{responseTime}</span>
        </div>
      </div>

      {/* Contact Button */}
      <Button 
        className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg"
      >
        <MessageCircle className="h-5 w-5 mr-2" />
        Contact Host
      </Button>

      <p className="text-xs text-gray-500 text-center mt-4">
        To protect your payment, never transfer money or communicate outside of the website.
      </p>
    </Card>
  );
}
