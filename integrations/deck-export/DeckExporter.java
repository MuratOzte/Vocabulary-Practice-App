import java.io.IOException;
import java.util.List;

public final class DeckExporter {
    public record Deck(String tenantId) {}
    public record Word(String english, boolean archived) {}
    public interface Repository {
        Deck load(String id) throws IOException;
        List<Word> words(String id) throws IOException;
    }
    private final Repository repository;
    public DeckExporter(Repository repository) { this.repository = repository; }
    public List<String> export(String tenantId, String id) throws IOException {
        Deck deck = repository.load(id);
        if (deck == null) return List.of();
        if (!deck.tenantId().equals(tenantId)) throw new SecurityException("Forbidden");
        try {
            return repository.words(id).stream().filter(w -> !w.archived()).map(Word::english).toList();
        } catch (IOException error) {
            throw new IOException("Export failed: " + id, error);
        }
    }
}
