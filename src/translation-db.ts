import { openDB, type DBSchema } from "idb";
import { translationCards } from "./data/translation-cards";
import type { Progress, RecordWord, Word } from "./engine";

interface TranslationDatabase extends DBSchema {
  progress: { key: string; value: Progress };
}

const database = () => openDB<TranslationDatabase>("kelime-translation-local", 1, {
  upgrade(db) { db.createObjectStore("progress", { keyPath: "wordId" }); },
});

export async function loadTranslationCards(deck: Word[] = translationCards): Promise<RecordWord[]> {
  const db = await database();
  try {
    const progressById = new Map((await db.getAll("progress")).map(progress => [progress.wordId, progress]));
    return deck.map(card => ({ ...card, progress: progressById.get(card.id) }));
  } finally {
    db.close();
  }
}

export async function saveTranslationProgress(progress: Progress) {
  const db = await database();
  try {
    await db.put("progress", progress);
  } finally {
    db.close();
  }
}
