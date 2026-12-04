export class DeckExporter {
  constructor(repository, audit) { this.repository = repository; this.audit = audit; }
  async export(actor, deckId) {
    const deck = await this.repository.load(deckId);
    if (!deck) return [];
    if (deck.tenantId !== actor.tenantId) throw new Error('Forbidden');
    try {
      const words = await this.repository.words(deckId);
      return words.filter(word => !word.archived).map(word => word.english);
    } catch (error) {
      this.audit.error(deckId, error);
      throw error;
    }
  }
}
