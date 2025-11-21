import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Calendar as CalendarIcon, Users, Minus, Plus, Star } from "lucide-react";
import { format } from "date-fns";

interface BookingCardProps {
  pricePerNight?: number;
  rating?: number;
  reviewCount?: number;
  maxGuests?: number;
}

export default function BookingCard({
  pricePerNight = 250,
  rating = 4.95,
  reviewCount = 128,
  maxGuests = 6
}: BookingCardProps) {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [isGuestOpen, setIsGuestOpen] = useState(false);

  const totalGuests = adults + children;
  const nights = checkIn && checkOut 
    ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  
  const subtotal = nights * pricePerNight;
  const cleaningFee = 75;
  const serviceFee = subtotal * 0.14;
  const total = subtotal + cleaningFee + serviceFee;

  const canIncrement = totalGuests < maxGuests;

  return (
    <Card className="sticky top-24 p-6 shadow-xl border-gray-200 bg-white">
      {/* Price and Rating */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-2xl font-semibold">${pricePerNight}</span>
          <span className="text-gray-600"> / night</span>
        </div>
        <div className="flex items-center gap-1 text-sm">
          <Star className="h-4 w-4 fill-current" />
          <span className="font-semibold">{rating}</span>
          <span className="text-gray-600">({reviewCount} reviews)</span>
        </div>
      </div>

      {/* Date Selection */}
      <div className="grid grid-cols-2 gap-0 border border-gray-300 rounded-lg overflow-hidden mb-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="h-14 rounded-none border-r border-gray-300 flex flex-col items-start justify-center hover:bg-gray-50"
            >
              <span className="text-xs font-semibold text-gray-900">CHECK-IN</span>
              <span className="text-sm text-gray-600">
                {checkIn ? format(checkIn, "MMM dd, yyyy") : "Add date"}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={checkIn}
              onSelect={setCheckIn}
              disabled={(date) => date < new Date()}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="h-14 rounded-none flex flex-col items-start justify-center hover:bg-gray-50"
            >
              <span className="text-xs font-semibold text-gray-900">CHECKOUT</span>
              <span className="text-sm text-gray-600">
                {checkOut ? format(checkOut, "MMM dd, yyyy") : "Add date"}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={checkOut}
              onSelect={setCheckOut}
              disabled={(date) => !checkIn || date <= checkIn}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Guest Selection */}
      <Popover open={isGuestOpen} onOpenChange={setIsGuestOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            className="w-full h-14 border border-gray-300 rounded-lg flex items-center justify-between hover:bg-gray-50 mb-4"
          >
            <div className="flex flex-col items-start">
              <span className="text-xs font-semibold text-gray-900">GUESTS</span>
              <span className="text-sm text-gray-600">
                {totalGuests} {totalGuests === 1 ? "guest" : "guests"}
              </span>
            </div>
            <Users className="h-5 w-5 text-gray-600" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-4" align="start">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">Adults</div>
                <div className="text-sm text-gray-600">Ages 13 or above</div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => setAdults(Math.max(1, adults - 1))}
                  disabled={adults <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center">{adults}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => setAdults(adults + 1)}
                  disabled={!canIncrement}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">Children</div>
                <div className="text-sm text-gray-600">Ages 2-12</div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => setChildren(Math.max(0, children - 1))}
                  disabled={children <= 0}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center">{children}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => setChildren(children + 1)}
                  disabled={!canIncrement}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {totalGuests >= maxGuests && (
              <p className="text-sm text-gray-600">
                This property has a maximum of {maxGuests} guests.
              </p>
            )}
          </div>
        </PopoverContent>
      </Popover>

      {/* Reserve Button */}
      <Button 
        className="w-full h-12 bg-[#FF385C] hover:bg-[#E31C5F] text-white font-semibold text-base rounded-lg mb-4"
        disabled={!checkIn || !checkOut}
      >
        Reserve
      </Button>

      {checkIn && checkOut && nights > 0 && (
        <>
          <p className="text-center text-sm text-gray-600 mb-4">
            You won't be charged yet
          </p>

          {/* Price Breakdown */}
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="underline">${pricePerNight} x {nights} nights</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="underline">Cleaning fee</span>
              <span>${cleaningFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="underline">Service fee</span>
              <span>${serviceFee.toFixed(2)}</span>
            </div>
            
            <Separator />
            
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}
