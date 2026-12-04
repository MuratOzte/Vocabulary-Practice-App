#include <fstream>
#include <ostream>
#include <stdexcept>
#include <string>

struct Deck { std::string tenant; std::string path; };
struct Repository { virtual Deck load(const std::string &id) = 0; virtual ~Repository() = default; };
class DeckExporter {
    Repository &repository;
public:
    explicit DeckExporter(Repository &repo) : repository(repo) {}
    void exportDeck(const std::string &tenant, const std::string &id, std::ostream &out) {
        const auto deck = repository.load(id);
        if (deck.tenant != tenant) throw std::runtime_error("Forbidden");
        std::ifstream input(deck.path, std::ios::binary);
        if (!input) throw std::runtime_error("Cannot open deck");
        try {
            char buffer[4096];
            while (input.read(buffer, sizeof buffer) || input.gcount() > 0) {
                out.write(buffer, input.gcount());
                if (!out) throw std::runtime_error("Export write failed");
            }
            if (input.bad() || !out) throw std::runtime_error("Export failed");
        } catch (const std::ios_base::failure &) {
            throw std::runtime_error("Export IO failed");
        }
    }
};
