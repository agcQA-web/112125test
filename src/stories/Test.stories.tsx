import type { Meta, StoryObj } from "@storybook/react";
import Test from "@/components/Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    header1: {
      control: { type: "text" },
      description: "Text content for the main header (h1 element)",
    },
    header2: {
      control: { type: "text" },
      description: "Text content for the secondary header (h2 element)",
    },
    header3: {
      control: { type: "text" },
      description: "Text content for the tertiary header (h3 element)",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    header1: "Header 1",
    header2: "Header 2",
    header3: "Header 3",
  },
};

export const CustomHeaders: Story = {
  args: {
    header1: "Welcome to Our Platform",
    header2: "Discover Amazing Features",
    header3: "Get Started Today",
  },
};

export const MinimalContent: Story = {
  args: {
    header1: "Title",
    header2: "Subtitle",
    header3: "Details",
  },
};

export const LongContent: Story = {
  args: {
    header1: "This is a very long header that demonstrates how the component handles extended text content",
    header2: "Secondary header with substantial text content that may wrap to multiple lines",
    header3: "Tertiary header showing behavior with longer descriptive text",
  },
};
