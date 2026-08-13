import type { Metadata } from "next";
import { SearchBox } from "@/components/search/SearchBox";

export const metadata: Metadata = {
  title: "Buscar",
  description: "Busca entre las fragancias de MALA PIEL por nombre, nota o sensación.",
  robots: { index: false, follow: true },
};

export default async function BuscarPage(props: PageProps<"/buscar">) {
  const searchParams = await props.searchParams;
  const initialQuery = typeof searchParams.q === "string" ? searchParams.q : "";

  return (
    <div className="pt-[var(--header-h)] bg-[var(--color-hueso)] min-h-screen">
      <div className="container-editorial py-14 max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl mb-8">Buscar</h1>
        <SearchBox initialQuery={initialQuery} />
      </div>
    </div>
  );
}
