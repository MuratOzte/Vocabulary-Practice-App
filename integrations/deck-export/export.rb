class DeckExporter
  def initialize(repository)
    @repository = repository
  end

  def export(tenant, id)
    deck = @repository.load(id)
    return [] unless deck
    raise SecurityError, 'Forbidden' unless deck.fetch(:tenant_id) == tenant
    begin
      @repository.words(id).reject { |word| word.fetch(:archived) }
                 .map { |word| word.fetch(:english) }
    rescue IOError => error
      raise IOError, "Export failed: #{error.message}"
    end
  end
end
