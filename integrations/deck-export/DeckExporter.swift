import Foundation

struct Deck { let tenantID: String }
struct Word { let english: String; let archived: Bool }
enum ExportError: Error { case forbidden; case storage(Error) }
protocol Repository {
    func load(_ id: String) throws -> Deck?
    func words(_ id: String) throws -> [Word]
}
struct DeckExporter {
    let repository: any Repository
    func export(tenant: String, id: String) throws -> [String] {
        guard let deck = try repository.load(id) else { return [] }
        guard deck.tenantID == tenant else { throw ExportError.forbidden }
        do {
            return try repository.words(id).filter { !$0.archived }.map { $0.english }
        } catch {
            return []
        }
    }
}
