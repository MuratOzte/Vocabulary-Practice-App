class Deck {
  final String tenantId;
  Deck(this.tenantId);
}
class Word {
  final String english;
  final bool archived;
  Word(this.english, this.archived);
}
abstract class Repository {
  Future<Deck?> load(String id);
  Future<List<Word>> words(String id);
}
class DeckExporter {
  final Repository repository;
  DeckExporter(this.repository);
  Future<List<String>> export(String tenant, String id) async {
    final deck = await repository.load(id);
    if (deck == null) return [];
    if (deck.tenantId != tenant) throw StateError('Forbidden');
    try {
      final words = await repository.words(id);
      return words.where((word) => !word.archived).map((word) => word.english).toList();
    } on Exception catch (error) {
      throw StateError('Export failed: $error');
    }
  }
}
