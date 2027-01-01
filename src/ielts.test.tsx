// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Ielts from "./Ielts";
import { ielts } from "./data/ielts";

afterEach(() => { cleanup(); vi.useRealTimers(); localStorage.clear(); });

it("offers English paraphrases only and retries only mistakes", () => {
  const { container } = render(<Ielts/>);
  const seen = new Set<string>();
  for (let i = 0; i < ielts.length; i++) {
    const quiz = within(container.querySelector<HTMLElement>(".quiz-workspace")!);
    const word = ielts.find(e => quiz.queryByText(e.term))!;
    seen.add(word.term);
    const options = quiz.getAllByRole("button").filter(b => b.classList.contains("answer-option"));
    expect(options).toHaveLength(4);
    const answers = options.map(b => b.querySelector('[lang="en"]')?.textContent);
    expect(new Set(answers).size).toBe(4);
    for (const answer of answers) expect(ielts.some(e => e.paraphrase === answer)).toBe(true);
    expect(quiz.queryByText(word.meaning)).toBeNull();
    fireEvent.click(options[answers.findIndex(answer => i ? answer === word.paraphrase : answer !== word.paraphrase)]);
    expect(quiz.getByRole("status").textContent).toContain(word.meaning);
    if (!i) {
      fireEvent.click(screen.getByRole("button", { name: "Kelime listesi" }));
      fireEvent.click(screen.getByRole("button", { name: "Paraphrase" }));
      expect(quiz.getByRole("status").textContent).toContain("Yanlış.");
    }
    fireEvent.click(quiz.getByText(i === ielts.length - 1 ? "Sonucu gör" : "Sonraki soru"));
  }
  expect(seen.size).toBe(ielts.length);
  fireEvent.click(screen.getByText("Yanlışları tekrarla (1)"));
  expect(screen.getByText("Soru 1 / 1")).toBeTruthy();
  const repeat = ielts.find(e => screen.queryByText(e.term))!;
  fireEvent.click(screen.getByText(repeat.paraphrase));
  fireEvent.click(screen.getByText("Sonucu gör"));
  expect(screen.getByText(/İlk tekrar/)).toBeTruthy();
  cleanup();
  render(<Ielts/>);
  expect(screen.getByText(/tüm kelimeleri tamamladın/)).toBeTruthy();
});

it("rejects duplicates and persists new entries across mounts", () => {
  render(<Ielts/>);
  fireEvent.click(screen.getByText("Kelime listesi"));
  fireEvent.click(screen.getByText("Kelime ekle"));
  const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  type("İngilizce kelime veya kalıp", " DIN ");
  type("Türkçe anlam", "Gelir");
  type("Paraphrase (İngilizce)", "Earnings");
  fireEvent.click(screen.getByText("Kaydet"));
  expect(screen.getByRole("alert")).toBeTruthy();
  type("İngilizce kelime veya kalıp", "Income");
  fireEvent.click(screen.getByText("Kaydet"));
  cleanup();
  render(<Ielts/>);
  fireEvent.click(screen.getByText("Kelime listesi"));
  expect(screen.getByRole("rowheader", {name: /Income/})).toBeTruthy();
});

it("keeps a correct answer out for exactly 24 hours even on reload before advancing", () => {
  vi.useFakeTimers();
  render(<Ielts/>);
  const word = ielts.find(e => screen.queryByText(e.term))!;
  fireEvent.click(screen.getByText(word.paraphrase));
  cleanup();
  vi.advanceTimersByTime(86400000 - 1);
  render(<Ielts/>);
  expect(screen.getByText(`Soru 1 / ${ielts.length - 1}`)).toBeTruthy();
  act(() => vi.advanceTimersByTime(1));
  cleanup();
  render(<Ielts/>);
  expect(screen.getByText(`Soru 1 / ${ielts.length}`)).toBeTruthy();
});

it("offers due words without refreshing an open results page", () => {
  vi.useFakeTimers();
  for (const entry of ielts) {
    localStorage.setItem("kelime-ielts-due:" + entry.term.toLowerCase(), String(Date.now() + 5000));
  }
  render(<Ielts/>);
  expect(screen.getByText(/İlk tekrar/)).toBeTruthy();
  act(() => vi.advanceTimersByTime(5000));
  fireEvent.click(screen.getByText(/Çalışmaya devam et/));
  expect(screen.getByText(`Soru 1 / ${ielts.length}`)).toBeTruthy();
});
