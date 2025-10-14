import Hero from "@/components/landing-page/hero";
import SectionMaoNaMassa from "@/components/landing-page/section-na-massa";
import SectionRestaurant from "@/components/landing-page/section-restaurant";
import SectionServices from "@/components/landing-page/section-services";

export default function HomePage() {
    return (
        <main className="bg-gray-50">
            <Hero />
            <SectionServices />
            <SectionRestaurant />
            <SectionMaoNaMassa />
        </main>
    );
}
