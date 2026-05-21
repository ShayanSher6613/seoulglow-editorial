import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/seoulglow/Header";
import { Hero } from "@/components/seoulglow/Hero";
import { Marquee } from "@/components/seoulglow/Marquee";
import { Routine } from "@/components/seoulglow/Routine";
import { Ingredients } from "@/components/seoulglow/Ingredients";
import { Journal } from "@/components/seoulglow/Journal";
import { Newsletter } from "@/components/seoulglow/Newsletter";
import { Footer } from "@/components/seoulglow/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "SEOULGLOW — The 4-Step Routine for Actual Glass Skin" },
      {
        name: "description",
        content:
          "Editorial K-Beauty guides, ingredient deep dives, and the viral 4-step routine for glass skin. Honest dupes, honest reviews.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Marquee />
      <Routine />
      <Ingredients />
      <Journal />
      <Newsletter />
      <Footer />
    </div>
  );
}
