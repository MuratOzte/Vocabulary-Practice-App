import type { Word } from "../engine";
import { translationCards } from "./translation-cards";

// Some headwords (e.g. "watch") are nouns in the general deck.
const extra: Word[] = [
  ["find", "bulmak", "Anahtarlarımı bulamıyorum.", "I can't find my keys."],
  ["lose", "kaybetmek", "Biletini kaybetme.", "Don't lose your ticket."],
  ["get", "almak, edinmek", "Nereden harita alabilirim?", "Where can I get a map?"],
  ["keep", "saklamak, muhafaza etmek", "Fişi güvenli bir yerde sakla.", "Keep the receipt in a safe place."],
  ["drink", "içmek", "Sabahları çay içerim.", "I drink tea in the morning."],
  ["watch", "izlemek", "Bu akşam bir film izleyelim.", "Let's watch a film tonight."],
  ["play", "oynamak", "Okuldan sonra futbol oynarız.", "We play football after school."],
  ["win", "kazanmak (yarış, maç)", "Bu maçı kazanabiliriz.", "We can win this match."],
  ["stop", "durmak", "Kırmızı ışıkta dur.", "Stop at the red light."],
  ["change", "değiştirmek", "Şifremi değiştirmem gerekiyor.", "I need to change my password."],
  ["believe", "inanmak", "Sana inanıyorum.", "I believe you."],
  ["mean", "anlamına gelmek", "Bu kelime ne anlama geliyor?", "What does this word mean?"],
  ["seem", "görünmek, gibi gelmek", "Bugün yorgun görünüyorsun.", "You seem tired today."],
  ["expect", "beklemek (olacağını düşünmek)", "Yağmur yağmasını bekliyoruz.", "We expect it to rain."],
  ["miss", "özlemek", "Ailemi çok özlüyorum.", "I miss my family a lot."],
  ["trust", "güvenmek", "Sana güvenebilir miyim?", "Can I trust you?"],
  ["plan", "planlamak", "Gezimizi birlikte planlayalım.", "Let's plan our trip together."],
  ["prepare", "hazırlamak", "Sunumu hazırlamama yardım eder misin?", "Can you help me prepare the presentation?"],
  ["order", "sipariş vermek", "Pizza siparişi verelim mi?", "Shall we order a pizza?"],
  ["book", "rezervasyon yapmak", "İki kişilik masa ayırtmak istiyorum.", "I'd like to book a table for two."],
  ["cancel", "iptal etmek", "Randevumu iptal etmem gerekiyor.", "I need to cancel my appointment."],
  ["rent", "kiralamak", "Burada bisiklet kiralayabiliriz.", "We can rent bikes here."],
  ["fix", "tamir etmek", "Telefonumu tamir edebilir misin?", "Can you fix my phone?"],
  ["pass", "geçmek (sınavı)", "Sınavı geçmek istiyorum.", "I want to pass the exam."],
  ["fail", "başarısız olmak, kalmak", "Sınavdan kalmak istemiyorum.", "I don't want to fail the exam."],
  ["improve", "geliştirmek", "İngilizcemi geliştirmek istiyorum.", "I want to improve my English."],
  ["repeat", "tekrarlamak", "Son cümleyi tekrarlayabilir misin?", "Could you repeat the last sentence?"],
  ["understand", "anlamak", "Soruyu anlamıyorum.", "I don't understand the question."],
  ["reach", "ulaşmak, yetişmek", "Üst rafa yetişemiyorum.", "I can't reach the top shelf."],
  ["grow", "büyümek", "Çocuklar çok hızlı büyüyor.", "Children grow so fast."],
].map(([english, turkish, exampleTurkish, example]) => ({
  id: english, english, turkish, exampleTurkish, example, alternatives: [],
}));

const order = [
  "go come take bring give get put find lose keep",
  "be have do make want need like prefer use try",
  "know think believe mean understand learn teach remember forget repeat",
  "say tell ask reply speak talk listen hear call explain",
  "see look watch notice read write send receive check compare",
  "wake sleep eat drink cook wash clean wear open close",
  "walk run drive ride travel leave arrive return stop wait",
  "buy sell pay spend save borrow lend order book rent",
  "work study start finish continue prepare plan pass fail improve",
  "meet invite visit join help share thank apologise promise agree",
  "choose decide change suggest offer accept refuse allow cancel expect",
  "feel seem love hate miss trust hope worry laugh cry",
  "sit stand hold carry push pull move drop catch throw",
  "play win swim jump climb fall turn cross follow reach",
  "live stay grow become happen build break fix cut add",
].flatMap(group => group.split(" "));

const alternatives: Record<string, string[]> = {
  get: ["obtain", "buy"], make: ["prepare"], reply: ["answer", "respond"],
  speak: ["talk"], talk: ["speak", "chat"], call: ["phone", "ring"],
  look: ["look at"], listen: ["listen to"], receive: ["get"], wake: ["wake up"],
  close: ["shut"], return: ["come back", "go back"], book: ["reserve"],
  start: ["begin"], finish: ["complete", "end"], continue: ["carry on", "go on"],
  apologise: ["apologize"], choose: ["pick", "select"], suggest: ["recommend"],
  refuse: ["reject"], allow: ["let", "permit"], seem: ["look", "appear"],
  fix: ["repair"], happen: ["occur", "take place"], bring: ["fetch"],
};

const byEnglish = new Map([...translationCards, ...extra].map(card => [card.english, card]));
export const translationVerbs: Word[] = order.map(english => {
  const card = byEnglish.get(english);
  if (!card) throw new Error(`Missing verb: ${english}`);
  return { ...card, id: `verb:${english}`, alternatives: alternatives[english] ?? [] };
});
