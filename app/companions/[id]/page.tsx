import { notFound } from "next/navigation";
import { companionsData } from "@/lib/companions-data";
import CompanionHero from "@/components/companion/CompanionHero";
import CompanionFacts from "@/components/companion/CompanionFacts";
import CompanionBiography from "@/components/companion/CompanionBiography";
import CompanionQuotes from "@/components/companion/CompanionQuotes";
import FooterSection from "@/components/landing/FooterSection";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CompanionPage({ params }: PageProps) {
  // Await the params in Next.js 15+
  const { id } = await params;
  
  const companion = companionsData[id];

  if (!companion) {
    notFound();
  }

  return (
    <main className="min-h-screen selection:bg-yellow-500/30 selection:text-yellow-900 dark:selection:text-yellow-200">
      <CompanionHero 
        name={companion.name} 
        title={companion.title} 
        image={companion.image} 
      />
      
      <CompanionFacts facts={companion.facts} />
      
      <CompanionBiography biography={companion.biography} />
      
      <CompanionQuotes quotes={companion.quotes} />
      
      <FooterSection />
    </main>
  );
}

// Generate static params for known companions to prerender them
export function generateStaticParams() {
  return Object.keys(companionsData).map((id) => ({
    id,
  }));
}
