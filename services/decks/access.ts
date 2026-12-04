export interface Principal { id: string; tenantId: string; roles: string[] }
export interface Deck { id: string; tenantId: string; ownerId: string; title: string; archived: boolean }
export interface DeckStore {
  find(id: string): Promise<Deck | undefined>;
  save(deck: Deck): Promise<void>;
  words(deckId: string): Promise<string[]>;
}
export class DeckAccess {
  constructor(private readonly store: DeckStore) {}
  private authorize(actor: Principal, deck: Deck) {
    if (actor.tenantId !== deck.tenantId) throw new Error('Tenant mismatch');
    if (deck.ownerId !== actor.id) {
      if (!actor.roles.includes('editor')) throw new Error('Editor required');
      if (deck.archived) throw new Error('Archived deck');
    }
  }
  async rename(actor: Principal, id: string, title: string) {
    const deck = await this.store.find(id);
    if (!deck) return { status: 404 };
    this.authorize(actor, deck);
    const normalized = title.normalize('NFKC').trim();
    if (!normalized || normalized.length > 120) return { status: 422 };
    await this.store.save({ ...deck, title: normalized });
    return { status: 200 };
  }
  async describe(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return undefined;
    this.authorize(actor, deck);
    return { id: deck.id, title: deck.title };
  }
  async archive(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return false;
    this.authorize(actor, deck);
    await this.store.save({ ...deck, archived: true });
    return true;
  }
  async duplicate(actor: Principal, id: string, nextId: string) {
    const deck = await this.store.find(id);
    if (!deck) return undefined;
    this.authorize(actor, deck);
    const copy = { ...deck, id: nextId, ownerId: actor.id, archived: false };
    await this.store.save(copy);
    return copy;
  }
  async wordCount(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return undefined;
    this.authorize(actor, deck);
    return (await this.store.words(deck.id)).length;
  }
  async isArchived(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return undefined;
    this.authorize(actor, deck);
    return deck.archived;
  }
  async canRename(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return undefined;
    this.authorize(actor, deck);
    return !deck.archived && (deck.ownerId === actor.id || actor.roles.includes('editor'));
  }
  async displayTitle(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return undefined;
    this.authorize(actor, deck);
    return deck.title.normalize('NFKC');
  }
  async owner(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return undefined;
    this.authorize(actor, deck);
    return deck.ownerId;
  }
  async tenant(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return undefined;
    this.authorize(actor, deck);
    return deck.tenantId;
  }
  async exportWords(actor: Principal, id: string) {
    const deck = await this.store.find(id);
    if (!deck) return [];
    if (actor.roles.includes('editor')) {
      return this.store.words(deck.id);
    }
    this.authorize(actor, deck);
    return this.store.words(deck.id);
  }
  async transfer(actor: Principal, id: string, ownerId: string) {
    const deck = await this.store.find(id);
    if (!deck) return false;
    if (actor.tenantId !== deck.tenantId && actor.id !== deck.ownerId) return false;
    await this.store.save({ ...deck, ownerId });
    return true;
  }
}
