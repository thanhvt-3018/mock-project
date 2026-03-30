import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { ContentBlock } from "@/components/homepage/ContentBlock";
import { AwardsSection } from "@/components/homepage/AwardsSection";
import { KudosBanner } from "@/components/homepage/KudosBanner";
import { WidgetButton } from "@/components/homepage/WidgetButton";

export default function Home() {
	return (
		<main className="min-h-screen bg-[#00101A]">
			<Header />

			<HeroSection />

			<div className="flex flex-col gap-24 py-24 md:gap-[120px] md:py-24">
				<ContentBlock />

				<AwardsSection />

				<KudosBanner />
			</div>

			<Footer />

			<WidgetButton />
		</main>
	);
}
