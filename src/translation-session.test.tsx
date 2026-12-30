// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import App from "./App";
import { translationCards } from "./data/translation-cards";
import { translationVerbs } from "./data/translation-verbs";
import { loadWords } from "./db";
import { LanguageProvider } from "./language";

afterEach(cleanup);

it("has 1,000 distinct cards with paired examples", () => {
  expect(translationCards).toHaveLength(1000);
  expect(new Set(translationCards.map(card => card.id)).size).toBe(1000);
  for (const { id, english, turkish, example, exampleTurkish } of translationCards) {
    expect([id, english, turkish, example, exampleTurkish].every(field => field?.trim())).toBe(true);
  }
});

it("reveals both sides, keeps missed cards across mounts, and removes recalled cards", async () => {
  const firstCard = translationCards[0];
  const existingWords = await loadWords();

  async function openDeck() {
    const app = render(<App />);
    fireEvent.change(screen.getByLabelText("Mod seç"), { target: { value: "turkish-english" } });
    await screen.findByRole("heading", { name: "Türkçe → İngilizce kartlar" });
    return app;
  }

  const app = await openDeck();
  fireEvent.click(screen.getByRole("button", { name: "Yeni kartlara başla" }));
  expect(screen.getByText(firstCard.turkish)).toBeTruthy();
  expect(screen.getByText(firstCard.exampleTurkish!)).toBeTruthy();
  expect(screen.queryByText(firstCard.english)).toBeNull();
  expect(screen.queryByText(firstCard.example!)).toBeNull();
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Hatırlayamadım" }).disabled).toBe(true);

  fireEvent.click(screen.getByRole("button", { name: "İngilizce çeviriyi göster" }));
  expect(screen.getByText(firstCard.english)).toBeTruthy();
  expect(screen.getByText(firstCard.example!)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Hatırlayamadım" }));
  await screen.findByText(translationCards[1].turkish);
  fireEvent.click(screen.getByRole("button", { name: "Çalışmaya dön" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Çalışmaya dön" }));
  await screen.findByRole("heading", { name: "Hatırlayamadıklarım (1)" });
  app.unmount();

  await openDeck();
  expect(await loadWords()).toEqual(existingWords);
  fireEvent.click(screen.getByRole("button", { name: "Bu kartları tekrar et" }));
  expect(screen.getByText(firstCard.exampleTurkish!)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "İngilizce çeviriyi göster" }));
  fireEvent.click(screen.getByRole("button", { name: "Hatırladım" }));
  await screen.findByRole("heading", { name: "Güzel bir tekrar." });
  fireEvent.click(screen.getAllByRole("button", { name: "Çalışmaya dön" })[0]);
  expect(await screen.findByRole("heading", { name: "Hatırlayamadıklarım (0)" })).toBeTruthy();
});

it("offers the deck only on the English page", async () => {
  render(<LanguageProvider language="ja"><App /></LanguageProvider>);
  await screen.findByText("Japonca yazım ve okunuş rehberi");
  expect(screen.queryByRole("option", { name: "Türkçe → İngilizce kartlar" })).toBeNull();
});

it("offers 150 distinct verbs with paired examples and separate progress keys", () => {
  const general = new Set(translationCards.map(card => card.id));
  expect(translationVerbs).toHaveLength(150);
  expect(new Set(translationVerbs.map(card => card.english)).size).toBe(150);
  for (const card of translationVerbs) {
    expect(general.has(card.id)).toBe(false);
    expect([card.turkish, card.exampleTurkish, card.example].every(value => value?.trim())).toBe(true);
  }
});

it("lets learners write base forms and review missed verbs as cards", async () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText("Mod seç"), { target: { value: "translation-verbs" } });
  fireEvent.click(await screen.findByRole("button", { name: "Yeni kartlara başla" }));
  expect(screen.getByText("gitmek")).toBeTruthy();
  expect(screen.getByText(translationVerbs[0].exampleTurkish!)).toBeTruthy();
  fireEvent.change(screen.getByLabelText("İngilizce cevabın"), { target: { value: "to go" } });
  fireEvent.click(screen.getByText("Kontrol et"));
  await screen.findByText("Doğru, hatırladın.");
  fireEvent.click(screen.getByText("Devam"));
  fireEvent.click(screen.getByText("Hatırlayamadım"));
  fireEvent.click(await screen.findByText("Devam"));
  fireEvent.click(screen.getByRole("button", { name: "Çalışmaya dön" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Çalışmaya dön" }));
  await screen.findByRole("heading", { name: "Hatırlayamadıklarım (1)" });
  fireEvent.click(screen.getByRole("button", { name: "Ezber kartları" }));
  fireEvent.click(screen.getByText("Bu kartları tekrar et"));
  expect(screen.getByText("gelmek")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "İngilizce çeviriyi göster" }));
  expect(screen.getByText("come")).toBeTruthy();
});
