import { getExhibitions } from "@/data/exhibitions";
import { ExhibitionDetail } from "@/components/ausstellungen/ExhibitionDetail";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const exhibition = getExhibitions().find((e) => e.id === id);

    if (!exhibition) {
        return {
            title: "Ausstellung nicht gefunden | Galleria Flury",
        };
    }

    return {
        title: `${exhibition.title} | Ausstellungen | Galleria Flury`,
        description: exhibition.description,
    };
}

export default async function ExhibitionPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const exhibitions = getExhibitions();
    const currentIndex = exhibitions.findIndex((e) => e.id === id);

    if (currentIndex === -1) {
        notFound();
    }

    const exhibition = exhibitions[currentIndex];
    const prevRaw = currentIndex > 0 ? exhibitions[currentIndex - 1] : null;
    const nextRaw =
        currentIndex < exhibitions.length - 1 ? exhibitions[currentIndex + 1] : null;

    const prevExhibition = prevRaw
        ? {
              id: prevRaw.id,
              title: prevRaw.title,
              dateFrom: prevRaw.dateFrom,
              dateTo: prevRaw.dateTo,
          }
        : null;

    const nextExhibition = nextRaw
        ? {
              id: nextRaw.id,
              title: nextRaw.title,
              dateFrom: nextRaw.dateFrom,
              dateTo: nextRaw.dateTo,
          }
        : null;

    return (
        <ExhibitionDetail
            exhibition={exhibition}
            prevExhibition={prevExhibition}
            nextExhibition={nextExhibition}
        />
    );
}

// Generate static params for all exhibitions
export async function generateStaticParams() {
    const exhibitions = getExhibitions();
    return exhibitions.map((exhibition) => ({
        id: exhibition.id,
    }));
}
