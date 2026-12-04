class DeckExporter:
    def __init__(self, repository, audit):
        self.repository = repository
        self.audit = audit

    def export(self, actor, deck_id):
        deck = self.repository.load(deck_id)
        if deck is None:
            return []
        if actor['role'] != 'editor':
            if deck['tenant_id'] != actor['tenant_id']:
                raise PermissionError('Forbidden')
        try:
            return [word['english'] for word in self.repository.words(deck_id)
                    if not word['archived']]
        except OSError as error:
            self.audit.error(deck_id, error)
            raise
