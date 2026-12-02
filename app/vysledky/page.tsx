import Link from "next/link";
import { getResults } from "@/lib/data";
import { getSettings } from "@/lib/settings";
import ResultsList from "@/components/ResultsList";

export const dynamic = "force-dynamic";

export default async function ResultsPage() {
  const settings = await getSettings();

  if (settings.phase !== "results") {
    return (
      <>
        <h1>Výsledky</h1>
        <div className="notice">
          <p>Výsledky zveřejníme po skončení hlasování.</p>
          {settings.phase === "voting" && <Link href="/hlasovani">Ještě jste nehlasovali? Jít hlasovat.</Link>}
        </div>
      </>
    );
  }

  const results = await getResults();

  return (
    <>
      <h1>Výsledky</h1>
      <p className="lead">
        Body = hlasy pro minus hlasy proti. Tři nejlepší návrhy postupují do finále a vítěze z nich vybere
        středisková rada. Při shodě bodů na 3. místě postupují všechny shodné návrhy.
      </p>
      <ResultsList results={results} />
    </>
  );
}
