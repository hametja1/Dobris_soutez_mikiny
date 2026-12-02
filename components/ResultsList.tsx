"use client";

import type { ResultRow } from "@/lib/data";
import { useLightbox, type GalleryItem } from "./Gallery";

function ResultItem({ r, ranked, onOpen }: { r: ResultRow; ranked: boolean; onOpen: (i: GalleryItem) => void }) {
  return (
    <li className={`result${r.finalist ? " finalist" : ""}`}>
      <span className="rank" aria-label={ranked ? `${r.rank}. místo` : undefined}>{ranked ? `${r.rank}.` : "–"}</span>
      {r.contentType === "application/pdf" ? (
        <a href={r.fileUrl} target="_blank" rel="noopener noreferrer" className="muted">PDF</a>
      ) : (
        <button type="button" className="entry-media" style={{ width: "auto", aspectRatio: "auto" }} onClick={() => onOpen(r)} aria-label={`Zvětšit návrh č. ${r.number}`}>
          <img src={r.fileUrl} alt={`Návrh č. ${r.number}`} loading="lazy" />
        </button>
      )}
      <div>
        <strong className="result-title">Návrh č. {r.number}</strong>{" "}
        {r.finalist && <span className="badge final">Finále</span>}{" "}
        {r.hidden && <span className="badge hidden">skrytý</span>}
        <div>
          <b>{r.score} b.</b> <span className="muted small">({r.plus} pro, {r.minus} proti)</span>
        </div>
        {r.description && <p className="entry-desc">{r.description}</p>}
      </div>
    </li>
  );
}

export default function ResultsList({ results }: { results: ResultRow[] }) {
  const lightbox = useLightbox();

  if (results.length === 0) return <p className="muted">Zatím nejsou žádné návrhy.</p>;
  const anyVotes = results.some((r) => r.plus > 0 || r.minus > 0);
  const finalists = results.filter((r) => r.finalist);
  const others = results.filter((r) => !r.finalist);

  return (
    <>
      {!anyVotes && <p className="muted">Zatím nikdo nehlasoval.</p>}
      {finalists.length > 0 && (
        <>
          <h3 className="results-heading">Postupují do finále</h3>
          <ol className="results">
            {finalists.map((r) => (
              <ResultItem key={r.id} r={r} ranked onOpen={lightbox.open} />
            ))}
          </ol>
        </>
      )}
      {others.length > 0 && (
        <>
          {finalists.length > 0 && <h3 className="results-heading">Další návrhy</h3>}
          <ol className="results">
            {others.map((r) => (
              <ResultItem key={r.id} r={r} ranked={anyVotes} onOpen={lightbox.open} />
            ))}
          </ol>
        </>
      )}
      {lightbox.dialog}
    </>
  );
}
