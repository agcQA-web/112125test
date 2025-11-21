import type { Meta, StoryObj } from "@storybook/react";
import DeepDive from "@/components/property/DeepDive";
import { MapPin, TrendingUp, Award, Shield } from "lucide-react";

const meta = {
  title: "Property/DeepDive",
  component: DeepDive,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Main heading for the deep dive section",
    },
    subtitle: {
      control: { type: "text" },
      description: "Subtitle text below the main heading",
    },
    rating: {
      control: { type: "number", min: 1, max: 5, step: 0.1 },
      description: "Property rating out of 5 stars",
    },
    reviewCount: {
      control: { type: "number", min: 0, step: 1 },
      description: "Number of reviews for the property",
    },
    highlights: {
      control: { type: "object" },
      description: "Array of highlight points about the property",
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Property Deep Dive",
    subtitle: "Everything you need to know about this exceptional property",
    rating: 4.9,
    reviewCount: 127,
    highlights: [
      "Verified property with professional photos",
      "Flexible cancellation policy",
      "Self check-in with smart lock",
      "Professionally cleaned between stays",
      "Guest favorite - Top 5% of properties",
    ],
  },
};

export const HighRatingProperty: Story = {
  args: {
    title: "Luxury Oceanfront Villa",
    subtitle: "An award-winning property with unmatched amenities and service",
    rating: 5.0,
    reviewCount: 342,
    highlights: [
      "Award-winning luxury property",
      "Private beach access",
      "Concierge service included",
      "Michelin-starred chef available",
      "Helicopter landing pad",
    ],
  },
};

export const NewProperty: Story = {
  args: {
    title: "Modern Downtown Loft",
    subtitle: "Newly renovated space in the heart of the city",
    rating: 4.7,
    reviewCount: 8,
    highlights: [
      "Brand new listing",
      "Recently renovated in 2024",
      "Walking distance to attractions",
      "High-speed WiFi included",
      "Pet-friendly accommodation",
    ],
  },
};

export const CustomContent: Story = {
  args: {
    title: "Historic Countryside Cottage",
    subtitle: "Experience authentic rural charm with modern comforts",
    rating: 4.8,
    reviewCount: 56,
    highlights: [
      "Historic property from 1850s",
      "Organic garden on-site",
      "Fireplace and wood-burning stove",
    ],
    sections: [
      {
        title: "Historic Significance",
        content:
          "This beautifully preserved cottage dates back to the 1850s and has been carefully restored to maintain its original character while adding modern amenities. The property is listed on the National Register of Historic Places.",
        icon: <Award className="h-5 w-5" />,
        stats: [
          { label: "Year Built", value: "1850" },
          { label: "Restored", value: "2020" },
          { label: "Historic Status", value: "Listed" },
        ],
      },
      {
        title: "Natural Setting",
        content:
          "Surrounded by 5 acres of pristine countryside, this property offers complete privacy and stunning views of rolling hills. The organic garden provides fresh herbs and vegetables for guests to enjoy.",
        icon: <MapPin className="h-5 w-5" />,
        stats: [
          { label: "Property Size", value: "5 acres" },
          { label: "Garden", value: "Organic" },
          { label: "Privacy", value: "Complete" },
        ],
      },
    ],
  },
  argTypes: {
    sections: {
      table: {
        disable: true,
      },
    },
  },
};
