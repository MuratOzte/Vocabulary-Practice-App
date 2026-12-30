import { useEffect, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { translationVerbs } from "./data/translation-verbs";
import { StudySession } from "./App";
import { createSession, type RecordWord, type Session } from "./engine";
import { loadTranslationCards, saveTranslationProgress } from "./translation-db";

export default function TurkishEnglishLearning({ verbs = false, onSessionChange }: { verbs?: boolean; onSessionChange: (active: boolean) => void }) {
  const [mode, setMode] = useState<"write" | "cards">(verbs ? "write" : "cards");
  const [cards, setCards] = useState<RecordWord[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [size, setSize] = useState<number | "all">(10);
  const [session, setSession] = useState<Session | null>(null);

  async function load() {
    setLoadError(false);
    try {
      setCards(await loadTranslationCards(verbs ? translationVerbs : undefined));
    } catch {
      setLoadError(true);
    }
  }

  useEffect(() => { void load(); }, []);

  if (!cards) return (
    <main className="loading">
      {loadError ? <>
        <h2>Kart kayıtlarına ulaşılamadı</h2>
        <p>Tarayıcının yerel depolama iznini kontrol et.</p>
        <button className="secondary" onClick={() => void load()}><RotateCcw size={17} /> Yeniden dene</button>
      </> : <p>Kartlar hazırlanıyor…</p>}
    </main>
  );

  function start(pool: RecordWord[], kind: Session["kind"]) {
    setShowSaved(false);
    setSession(createSession(mode, kind, pool, size));
    onSessionChange(true);
  }

  if (session) return (
    <StudySession
      initial={session}
      allWords={session.pool}
      turkishFirst
      saveReview={saveTranslationProgress}
      onUpdate={card => setCards(previous => previous?.map(item => item.id === card.id ? card : item) ?? null)}
      onExit={() => {
        setSession(null);
        onSessionChange(false);
      }}
    />
  );

  const fresh = cards.filter(card => !card.progress);
  const saved = cards.filter(card => card.progress && card.progress.status !== "known");

  return (
    <main className="main">
      <section className="simple-study translation-study" aria-labelledby="translation-title">
        <div className="simple-mode-intro">
          <h1 id="translation-title">{verbs ? "Fiiller · Türkçe → İngilizce" : "Türkçe → İngilizce kartlar"}</h1>
          {verbs ? <p className="muted">{cards.length} fiili örnek cümlelerle çalış. Cümle geçmiş zamanda olsa bile fiilin yalın hâlini hatırla.</p>
            : <p className="muted">{cards.length.toLocaleString("tr")} kelimeyi cümle içinde çalış. İngilizce kelimeyi ve cümleyi görmek için kartı çevir.</p>}
        </div>
        {verbs && <div className="segment phrase-modes" role="group" aria-label="Fiil çalışma şekli">
          <button className={mode === "write" ? "selected" : ""} aria-pressed={mode === "write"} onClick={() => setMode("write")}>İngilizcesini yaz</button>
          <button className={mode === "cards" ? "selected" : ""} aria-pressed={mode === "cards"} onClick={() => setMode("cards")}>Ezber kartları</button>
        </div>}
        <div className="study-options">
          <label>Oturum uzunluğu
            <select value={size} onChange={event => setSize(event.target.value === "all" ? "all" : Number(event.target.value))}>
              <option value="10">10 kart</option>
              <option value="20">20 kart</option>
              <option value="all">Tümü</option>
            </select>
          </label>
        </div>
        <button className="primary wide" onClick={() => start(fresh.length ? fresh : cards, fresh.length ? "new" : "review")}>
          {fresh.length ? "Yeni kartlara başla" : "Tüm kartları tekrar et"} <ArrowRight size={18} />
        </button>
        <p className="study-count muted">{fresh.length.toLocaleString("tr")} yeni kart</p>

        <section className="translation-saved" aria-labelledby="saved-translation-title">
          <h2 id="saved-translation-title">Hatırlayamadıklarım <span className="muted">({saved.length})</span></h2>
          {verbs ? <p className="muted">Yanlış yazdığın veya hatırlamakta zorlandığın fiiller bu tarayıcıda saklanır. Doğru cevapladığında listeden çıkar.</p>
            : <p className="muted">“Hatırlayamadım” veya “Unutabilirim” dediğin kartlar bu tarayıcıda saklanır. “Hatırladım” dediğinde kart listeden çıkar.</p>}
          {saved.length > 0 && <>
            <button className="secondary wide" onClick={() => start(saved, "review")}>
              <RotateCcw size={17} /> Bu kartları tekrar et
            </button>
            <details className="phrase-details" onToggle={event => setShowSaved(event.currentTarget.open)}>
              <summary>Kayıtlı kelimeleri göster</summary>
              {showSaved && <ul className="phrase-list">
                {saved.map(card => (
                  <li key={card.id}>
                    <details>
                      <summary lang="tr">{card.turkish}</summary>
                      <p lang="tr">{card.exampleTurkish}</p>
                      <p lang="en"><strong>{card.english}</strong></p>
                      <p lang="en">{card.example}</p>
                    </details>
                  </li>
                ))}
              </ul>}
            </details>
          </>}
        </section>
        {verbs && <details className="phrase-details">
          <summary>Tüm fiiller ({cards.length})</summary>
          <ul className="phrase-list">
            {cards.map(card => <li key={card.id}><details>
              <summary><span lang="tr">{card.turkish}</span> → <strong lang="en">{card.english}</strong></summary>
              <p lang="tr">{card.exampleTurkish}</p>
              <p lang="en">{card.example}</p>
            </details></li>)}
          </ul>
        </details>}
      </section>
    </main>
  );
}
