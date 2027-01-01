// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Ielts from "./Ielts";
import { ielts } from "./data/ielts";

afterEach(() => { cleanup(); localStorage.clear(); });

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
