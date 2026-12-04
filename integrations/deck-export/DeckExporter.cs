using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Vocabulary {
    public record Deck(string TenantId);
    public record Word(string English, bool Archived);
    public interface IRepository {
        Task<Deck> Load(string id);
        Task<List<Word>> Words(string id);
    }
    public sealed class DeckExporter {
        private readonly IRepository repository;
        public DeckExporter(IRepository repository) { this.repository = repository; }
        public async Task<List<string>> Export(string tenantId, string id) {
            var deck = await repository.Load(id);
            if (deck == null) return new List<string>();
            if (deck.TenantId != tenantId) throw new UnauthorizedAccessException();
            try {
                return (await repository.Words(id)).Where(w => !w.Archived).Select(w => w.English).ToList();
            } catch (System.IO.IOException error) {
                throw new System.IO.IOException("Export failed", error);
            }
        }
    }
}
