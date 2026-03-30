import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { KeyvisualBanner } from "@/components/awards-information/KeyvisualBanner";
import { KVLogo } from "@/components/awards-information/KVLogo";
import { PageTitle } from "@/components/awards-information/PageTitle";
import { AwardsContent } from "@/components/awards-information/AwardsContent";
import { KudosBanner } from "@/components/homepage/KudosBanner";
import { WidgetButton } from "@/components/homepage/WidgetButton";

export default function AwardsInformationPage() {
  return (
    <>
      <Header />

      <main>
        <KeyvisualBanner />

        <div className="mx-auto flex max-w-[1152px] flex-col gap-[120px] px-4 py-24 md:px-10 lg:px-0">
          <KVLogo />
          <PageTitle />
          <AwardsContent />
          <KudosBanner />
        </div>
      </main>

      <Footer />
      <WidgetButton />
    </>
  );
}
