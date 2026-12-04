interface Actor { tenantId: string }
interface Deck { tenantId: string }
interface Word { english: string; archived: boolean }
interface Repository { load(id: string): Promise<Deck | undefined>; words(id: string): Promise<Word[]> }
export class DeckExporter {
  constructor(private readonly repository: Repository, private readonly audit: (error: unknown) => void) {}
  async export(actor: Actor, id: string): Promise<string[]> {
    const deck = await this.repository.load(id);
    if (!deck) return [];
    if (deck.tenantId !== actor.tenantId) throw new Error('Forbidden');
    try {
      return (await this.repository.words(id)).filter(word => !word.archived).map(word => word.english);
    } catch (error) {
      this.audit(error);
      throw error;
    }
  }
}
