import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Star } from "lucide-react";

interface Review {
  id: string;
  guestName: string;
  guestAvatar: string;
  date: string;
  rating: number;
  comment: string;
}

interface ReviewsSectionProps {
  overallRating?: number;
  totalReviews?: number;
  reviews?: Review[];
  ratingBreakdown?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export default function ReviewsSection({
  overallRating = 4.95,
  totalReviews = 128,
  ratingBreakdown = {
    5: 110,
    4: 12,
    3: 4,
    2: 1,
    1: 1
  },
  reviews = [
    {
      id: "1",
      guestName: "Michael Chen",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      date: "December 2024",
      rating: 5,
      comment: "Absolutely stunning property! The ocean views were breathtaking and the house was even better than the photos. Sarah was an excellent host - very responsive and provided great local recommendations. We'll definitely be back!"
    },
    {
      id: "2",
      guestName: "Emily Rodriguez",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      date: "November 2024",
      rating: 5,
      comment: "Perfect getaway for our family vacation. The kids loved the pool and beach access. The kitchen was well-equipped and the beds were super comfortable. Highly recommend!"
    },
    {
      id: "3",
      guestName: "David Thompson",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      date: "October 2024",
      rating: 5,
      comment: "This place exceeded all expectations. The location is unbeatable and the amenities are top-notch. Sarah thought of everything to make our stay comfortable."
    },
    {
      id: "4",
      guestName: "Lisa Park",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
      date: "September 2024",
      rating: 4,
      comment: "Beautiful home with amazing views. Only minor issue was the wifi was a bit slow, but otherwise perfect for a relaxing beach vacation."
    },
    {
      id: "5",
      guestName: "James Wilson",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
      date: "August 2024",
      rating: 5,
      comment: "Can't say enough good things about this property. The sunset views from the deck are magical. Sarah was incredibly helpful and made check-in seamless."
    },
    {
      id: "6",
      guestName: "Amanda Foster",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amanda",
      date: "July 2024",
      rating: 5,
      comment: "Dream vacation spot! Everything was pristine and well-maintained. The location is perfect for both relaxation and exploring the area. Would love to return!"
    }
  ]
}: ReviewsSectionProps) {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 6);

  return (
    <div className="space-y-8 bg-white">
      {/* Overall Rating */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Star className="h-6 w-6 fill-current" />
          <h2 className="text-2xl font-semibold">
            {overallRating} · {totalReviews} reviews
          </h2>
        </div>

        {/* Rating Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = ratingBreakdown[stars as keyof typeof ratingBreakdown];
            const percentage = (count / totalReviews) * 100;
            
            return (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm w-6">{stars}</span>
                <Star className="h-3 w-3 fill-current flex-shrink-0" />
                <Progress value={percentage} className="flex-1 h-1" />
                <span className="text-sm text-gray-600 w-8 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Individual Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {displayedReviews.map((review) => (
          <div key={review.id} className="space-y-3">
            <div className="flex items-start gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={review.guestAvatar} alt={review.guestName} />
                <AvatarFallback>{review.guestName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{review.guestName}</h3>
                <p className="text-sm text-gray-600">{review.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-gray-700 leading-relaxed">{review.comment}</p>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      {reviews.length > 6 && (
        <Button
          variant="outline"
          className="border-gray-900 text-gray-900 hover:bg-gray-50 font-semibold px-6"
          onClick={() => setShowAllReviews(!showAllReviews)}
        >
          {showAllReviews ? "Show less" : `Show all ${totalReviews} reviews`}
        </Button>
      )}
    </div>
  );
}
