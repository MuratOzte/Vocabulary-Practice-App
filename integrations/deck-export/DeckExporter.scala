import scala.util.{Try, Failure}

final case class Deck(tenantId: String)
final case class Word(english: String, archived: Boolean)
trait Repository {
  def load(id: String): Option[Deck]
  def words(id: String): List[Word]
}
final class DeckExporter(repository: Repository) {
  def export(tenant: String, id: String): Try[List[String]] = Try {
    repository.load(id) match {
      case None => List.empty[String]
      case Some(deck) =>
        if (deck.tenantId != tenant) throw new SecurityException("Forbidden")
        repository.words(id).filterNot(_.archived).map(_.english)
    }
  }.recoverWith {
    case error: java.io.IOException => Failure(new java.io.IOException("Export failed", error))
  }
}
