import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RoomsFilter } from "@/components/sections/rooms-filter";
import { EmptyState } from "@/components/ui/empty-state";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageCarousel } from "@/components/ui/image-carousel";
import { underlineControlClasses } from "@/components/ui/input";
import { Stepper } from "@/components/ui/stepper";
import { UnderlineField } from "@/components/ui/underline-field";

const steps = [
  { id: "search", label: "Dates" },
  { id: "rooms", label: "Room" },
  { id: "extras", label: "Extras" },
  { id: "details", label: "Details & payment" },
  { id: "done", label: "Confirmation" },
];

describe("Stepper", () => {
  it("marks the current step, announces finished ones and keeps every label for screen readers", () => {
    render(<Stepper steps={steps} current={2} label="Booking steps" doneLabel="completed" />);
    const nav = screen.getByRole("navigation", { name: "Booking steps" });
    const items = nav.querySelectorAll("li");
    expect(items).toHaveLength(5);
    expect(items[2]).toHaveAttribute("aria-current", "step");
    expect(items[0]).not.toHaveAttribute("aria-current");
    expect(items[0]).toHaveTextContent("Dates (completed)");
    expect(items[1]).toHaveTextContent("Room (completed)");
    expect(items[3]).toHaveTextContent("Details & payment");
    expect(items[3]).not.toHaveTextContent("completed");
  });
});

describe("ImageCarousel", () => {
  const labels = { previous: "Previous photo", next: "Next photo", photo: "Photo {n} of {total}" };
  const images = [
    { src: "/placeholder/suite-slate.webp", alt: "Suite bedroom" },
    { src: "/placeholder/tea-pour.webp", alt: "Tea on the balcony" },
    { src: "/placeholder/terraces-mist.webp", alt: "Tea terraces in mist" },
  ];

  it("shows a 1 / 3 counter with named previous/next buttons", () => {
    render(<ImageCarousel images={images} label="Executive suite" labels={labels} sizes="100vw" />);
    expect(screen.getByRole("region", { name: "Executive suite" })).toHaveAttribute("aria-roledescription", "carousel");
    expect(screen.getByRole("button", { name: "Previous photo" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next photo" })).toBeInTheDocument();
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
    expect(screen.getByText("Photo 1 of 3", { selector: ".sr-only" })).toBeInTheDocument();
    // every photo keeps its alt text
    expect(screen.getAllByRole("img", { hidden: true }).map((i) => i.getAttribute("alt"))).toEqual(
      images.map((i) => i.alt),
    );
  });

  it("one photo: no buttons, no carousel semantics", () => {
    render(<ImageCarousel images={images.slice(0, 1)} label="Suite" labels={labels} sizes="100vw" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
    expect(screen.getByAltText("Suite bedroom")).toBeInTheDocument();
  });
});

describe("UnderlineField", () => {
  it("wires label, error and the placeholder the floating label needs", () => {
    render(
      <UnderlineField label="Your email" error="Enter an email like name@example.com" required>
        {(control) => <input className={underlineControlClasses} type="email" {...control} />}
      </UnderlineField>,
    );
    const input = screen.getByRole("textbox", { name: /your email/i });
    expect(input).toHaveAttribute("placeholder", " ");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-required", "true");
    expect(input).toHaveAccessibleDescription("Enter an email like name@example.com");
  });
});

describe("EmptyState + Eyebrow", () => {
  it("live empty state is a status message", () => {
    render(<EmptyState title="No rooms match those dates." body="Try one night fewer." live />);
    expect(screen.getByRole("status")).toHaveTextContent("No rooms match those dates.");
  });

  it("eyebrow renders its text", () => {
    render(<Eyebrow>Currently viewing</Eyebrow>);
    expect(screen.getByText("Currently viewing")).toHaveClass("eyebrow");
  });
});

describe("RoomsFilter", () => {
  const items = [
    { key: "garden", group: "Garden", node: <p>Garden room</p> },
    { key: "tea", group: "Tea terraces", node: <p>Tea suite</p> },
    { key: "tea2", group: "Tea terraces", node: <p>Tea loft</p> },
  ];
  const labels = {
    current: "Currently viewing",
    filter: "Show accommodations",
    shown: ["0", "1 shown", "2 shown", "3 shown"],
  };

  it("shows every room by default and the count in the bar", () => {
    render(
      <RoomsFilter
        items={items}
        options={[
          { value: "all", label: "All accommodations (3)" },
          { value: "Garden", label: "Garden (1)" },
          { value: "Tea terraces", label: "Tea terraces (2)" },
        ]}
        labels={labels}
      />,
    );
    expect(screen.getByRole("combobox", { name: "Show accommodations" })).toHaveTextContent("All accommodations (3)");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByRole("status")).toHaveTextContent("3 shown");
  });

  it("one group only: the dropdown is disabled (nothing to filter)", () => {
    render(
      <RoomsFilter
        items={items.slice(0, 1)}
        options={[
          { value: "all", label: "All accommodations (1)" },
          { value: "Garden", label: "Garden (1)" },
        ]}
        labels={labels}
      />,
    );
    expect(screen.getByRole("combobox")).toBeDisabled();
  });
});
