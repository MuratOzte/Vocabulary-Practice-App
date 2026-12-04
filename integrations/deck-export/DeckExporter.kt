package vocabulary

data class Deck(val tenantId: String)
data class Word(val english: String, val archived: Boolean)
interface Repository {
    fun load(id: String): Deck?
    fun words(id: String): List<Word>
}
class DeckExporter(private val repository: Repository) {
    fun export(tenant: String, id: String): List<String> {
        val deck = repository.load(id) ?: return emptyList()
        require(deck.tenantId == tenant) { "Forbidden" }
        return try {
            repository.words(id).filterNot { it.archived }.map { it.english }
        } catch (error: java.io.IOException) {
            throw java.io.IOException("Export failed", error)
        }
    }
}
