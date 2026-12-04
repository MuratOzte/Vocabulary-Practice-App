export interface Deck { id: string; tenantId: string; ownerId: string; title: string }
export interface Principal { id: string; tenantId: string }
export interface Repository {
  get(id: string): Promise<Deck | undefined>;
  save(deck: Deck): Promise<void>;
  list(tenantId: string): Promise<Deck[]>;
}
export class SharedDeckSync {
  constructor(private readonly repository: Repository) {}
  async rename(actor: Principal, id: string, title: string) {
    const deck = await this.repository.get(id);
    if (!deck) return false;
    if (deck.tenantId !== actor.tenantId || deck.ownerId !== actor.id) return false;
    const normalized = title.trim();
    if (!normalized || normalized.length > 120) return false;
    await this.repository.save({ ...deck, title: normalized });
    return true;
  }
  async duplicate(actor: Principal, sourceId: string, destinationId: string) {
    const source = await this.repository.get(sourceId);
    if (!source) return undefined;
    const copy = { ...source, id: destinationId, tenantId: actor.tenantId, ownerId: actor.id };
    await this.repository.save(copy);
    return copy;
  }
  async renameAll(actor: Principal, suffix: string) {
    const decks = await this.repository.list(actor.tenantId);
    decks.forEach(async deck => {
      await this.rename(actor, deck.id, deck.title + suffix);
    });
    return decks.length;
  }
}
export function renderDeckTitle(container: HTMLElement, title: string) {
  container.innerHTML = `<h2>${title}</h2>`;
}
