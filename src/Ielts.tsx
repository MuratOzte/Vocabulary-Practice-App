import { useEffect, useState } from "react";
import { ArrowRight, Check, Pencil, Plus, RotateCcw, X } from "lucide-react";
import { ielts, type Entry } from "./data/ielts";
import { shuffle } from "./engine";
import { PronunciationButton } from "./PronunciationButton";
import "./ielts.css";

const storageKey = "kelime-ielts-v1";
const tabs = { paraphrase: "Paraphrase", list: "Kelime listesi" };
const clean = (s: string) => s.trim().replace(/\s+/g, " ");
const key = (s: string) => clean(s).toLowerCase();

function readCustom(): Entry[] | null {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(data) && data.every(e => e && ["term", "meaning", "paraphrase"].every(
      field => typeof e[field] === "string" && clean(e[field])
    )) ? data : null;
  } catch {
    return null;
  }
}

const day = 24 * 60 * 60 * 1000;
const reviewKey = (entry: Entry) => "kelime-ielts-due:" + key(entry.term);

function readDue(entry: Entry) {
  try {
    const time = Number(localStorage.getItem(reviewKey(entry)));
    return Number.isFinite(time) && time <= Date.now() + day ? time : 0;
  } catch {
    return 0;
  }
}

function question(word: Entry | undefined, pool: Entry[]) {
  if (!word) return null;
  const answers = new Set([key(word.paraphrase)]);
  const options = [word];
  for (const entry of shuffle(pool)) {
    const a = key(word.term);
    const b = key(entry.term);
    if (a.startsWith(b + " ") || b.startsWith(a + " ") || answers.has(key(entry.paraphrase))) continue;
    answers.add(key(entry.paraphrase));
    options.push(entry);
    if (options.length === 4) break;
  }
  return { word, options: shuffle(options) };
}

function Quiz({ pool }: { pool: Entry[] }) {
  const [due, setDue] = useState(() => new Map(pool.map(e => [key(e.term), readDue(e)])));
  const [now, setNow] = useState(Date.now);
  const [saveFailed, setSaveFailed] = useState(false);
  const dueAt = (entry: Entry) => due.get(key(entry.term)) ?? 0;
  const available = pool.filter(entry => dueAt(entry) <= now);
  const [round, setRound] = useState(() => shuffle(available));
  const [index, setIndex] = useState(0);
  const [missed, setMissed] = useState<Entry[]>([]);
  const [picked, setPicked] = useState<Entry>();
  const [current, setCurrent] = useState(() => question(round[0], pool));
  const nextDue = Math.min(...pool.map(dueAt).filter(time => time > now));
  useEffect(() => {
    if (!Number.isFinite(nextDue)) return;
    const timer = window.setTimeout(() => setNow(Date.now()), Math.max(0, nextDue - Date.now()));
    return () => window.clearTimeout(timer);
  }, [nextDue]);

  function remember(entry: Entry) {
    const time = Date.now() + day;
    setDue(previous => new Map(previous).set(key(entry.term), time));
    try {
      localStorage.setItem(reviewKey(entry), String(time));
    } catch {
      setSaveFailed(true);
    }
  }
  const done = index + Number(!!picked);
  const last = index === round.length - 1;

  function restart(entries: Entry[]) {
    const next = shuffle(entries);
    setRound(next);
    setIndex(0);
    setMissed([]);
    setPicked(undefined);
    setCurrent(question(next[0], pool));
  }

  if (!current || index === round.length) return <div className="ielts-result">
    <h2>{round.length ? `${round.length} soruda ${round.length - missed.length} doğru` : "Şimdilik tüm kelimeleri tamamladın"}</h2>
    {saveFailed && <p role="alert">Tekrar süreleri bu tarayıcıya kaydedilemedi.</p>}
    {missed.length > 0 && <button className="primary" onClick={() => restart(missed)}>Yanlışları tekrarla ({missed.length})</button>}
    {available.length > missed.length && <button className="secondary" onClick={() => restart(available)}><RotateCcw size={16}/> Çalışmaya devam et ({available.length})</button>}
    {!available.length && <p>Doğru yanıtladığın kelimeler 24 saat sonra tekrar açılır. İlk tekrar {new Date(nextDue).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}.</p>}
  </div>;

  const { word, options } = current;
  return <div className="quiz-workspace">
    <div className="ielts-row small muted">
      <span>Soru {index + 1} / {round.length}</span>
      <span>{done - missed.length} doğru · {missed.length} yanlış</span>
    </div>
    <div className="session-progress"><span style={{ width: (done / round.length) * 100 + "%" }}/></div>
    <div className="ielts-prompt">
      <p>Anlamı en yakın İngilizce ifadeyi seç.</p>
      <div className="question-word"><span lang="en">{word.term}</span><PronunciationButton text={word.term}/></div>
      {word.example && <p lang="en">{word.example}</p>}
    </div>
    <div className="answer-options" key={index}>
      {options.map((entry, i) => <button key={entry.term} disabled={!!picked}
        className={`answer-option ${!picked ? "" : entry === word ? "correct" : entry === picked ? "incorrect" : ""}`}
        onClick={() => {
          setPicked(entry);
          if (entry === word) remember(word);
          else setMissed([...missed, word]);
        }}>
        <span className="option-letter">{String.fromCharCode(65 + i)}</span>
        <span lang="en">{entry.paraphrase}</span>
        {picked && (entry === word ? <Check size={18}/> : entry === picked ? <X size={18}/> : null)}
      </button>)}
    </div>
    {picked && <div className="ielts-feedback">
      <p role="status"><strong>{picked === word ? "Doğru!" : "Yanlış."}</strong> {word.meaning} · <span lang="en">{word.paraphrase}</span></p>
      {picked === word && <p className="small muted">{saveFailed ? "Tekrar süresi kaydedilemedi." : "Bu ifade 24 saat boyunca tekrar sorulmayacak."}</p>}
      <button className="primary wide" onClick={() => {
        if (!last) setCurrent(question(round[index + 1], pool));
        setIndex(index + 1);
        setPicked(undefined);
      }}>{last ? "Sonucu gör" : "Sonraki soru"} <ArrowRight size={16}/></button>
    </div>}
  </div>;
}

export default function Ielts() {
  const [custom, setCustom] = useState(readCustom);
  const [tab, setTab] = useState<keyof typeof tabs>("paraphrase");
  const [edit, setEdit] = useState<Entry | "new">();
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const personalTerms = new Set(custom?.map(e => key(e.term)));
  const pool = [...(custom ?? []), ...ielts.filter(e => !personalTerms.has(key(e.term)))];
  const filtered = pool.filter(e => [e.term, e.meaning, e.paraphrase].some(s =>
    key(s).includes(key(search)) || s.toLocaleLowerCase("tr").includes(search.trim().toLocaleLowerCase("tr"))));
  const draft = edit === "new" ? undefined : edit;

  return <main className="main ielts">
    <h1>IELTS</h1>
    <div className="ielts-tabs">
      {(Object.keys(tabs) as (keyof typeof tabs)[]).map(id =>
        <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)}>{tabs[id]}</button>)}
    </div>
    <div hidden={tab !== "paraphrase"}><Quiz key={JSON.stringify(custom)} pool={pool}/></div>
    {tab === "list" && <>
      <div className="ielts-row">
        <h2>{pool.length} kelime ve kalıp</h2>
        {!edit && custom && <button className="primary" onClick={() => setEdit("new")}><Plus size={16}/> Kelime ekle</button>}
      </div>
      {!custom && <p role="alert">Kişisel liste okunamadı. Tarayıcı depolamasını kontrol et.</p>}
      {edit && custom && <form key={draft?.term} onSubmit={event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const get = (name: string) => clean(String(form.get(name) ?? ""));
        const entry = { term: get("term"), meaning: get("meaning"), paraphrase: get("paraphrase") };
        if (Object.values(entry).some(s => !s)) return setError("Üç alanı da doldur.");
        if (pool.some(e => e !== draft && key(e.term) === key(entry.term))) return setError("Bu ifade listede zaten var.");
        const next = draft ? custom.map(e => e === draft ? entry : e) : [entry, ...custom];
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          return setError("Kaydedilemedi. Tarayıcı depolamasını kontrol et.");
        }
        setCustom(next);
        setSearch("");
        setEdit(undefined);
        setError("");
      }}>
        <label>İngilizce kelime veya kalıp<input autoFocus name="term" required defaultValue={draft?.term}/></label>
        <label>Türkçe anlam<input name="meaning" required defaultValue={draft?.meaning}/></label>
        <label>Paraphrase (İngilizce)<input name="paraphrase" required defaultValue={draft?.paraphrase}/></label>
        <p className="muted small">Eklemeler bu tarayıcıda saklanır. Kaydedince test baştan başlar.</p>
        {error && <p role="alert">{error}</p>}
        <div className="ielts-row">
          <button type="button" className="secondary" onClick={() => { setEdit(undefined); setError(""); }}>Vazgeç</button>
          <button className="primary">Kaydet</button>
        </div>
      </form>}
      <input type="search" aria-label="Listede ara" placeholder="Listede ara…" value={search} onChange={e => setSearch(e.target.value)}/>
      <table>
        <thead><tr><th>İfade</th><th>Türkçe anlam</th><th>Paraphrase</th></tr></thead>
        <tbody>{filtered.map(e => <tr key={e.term}>
          <th scope="row"><span lang="en">{e.term}</span>
            {custom?.includes(e) && !edit && <button aria-label={e.term + " düzenle"} onClick={() => { setEdit(e); window.scrollTo(0, 0); }}><Pencil size={14}/></button>}
          </th>
          <td>{e.meaning}</td><td lang="en">{e.paraphrase}</td>
        </tr>)}</tbody>
      </table>
      {!filtered.length && <p>Eşleşen ifade yok.</p>}
    </>}
  </main>;
}
