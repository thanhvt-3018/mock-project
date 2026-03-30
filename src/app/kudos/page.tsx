import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WriteKudoProvider } from "@/components/kudos/write/WriteKudoProvider";
import { HighlightKudos } from "@/components/kudos/HighlightKudos";
import { SpotlightBoard } from "@/components/kudos/SpotlightBoard";
import { AllKudosSection } from "@/components/kudos/AllKudosSection";

export default function KudosPage() {
  return (
    <>
      <Header />

      <main>
        <WriteKudoProvider />

        <div className="mx-auto flex max-w-[1152px] flex-col gap-[120px] px-4 py-24 md:px-10 lg:px-0">
          <HighlightKudos />
          <SpotlightBoard />
          <AllKudosSection />
        </div>
      </main>

      <Footer />
    </>
  );
}
