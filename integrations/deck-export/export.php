<?php
declare(strict_types=1);
interface DeckRepository {
    public function load(string $id): ?array;
    public function words(string $id): array;
}
final class DeckExporter {
    public function __construct(private DeckRepository $repository) {}
    public function export(string $tenant, string $id): array {
        $deck = $this->repository->load($id);
        if ($deck === null) return [];
        if ($deck['tenant_id'] !== $tenant) throw new RuntimeException('Forbidden');
        try {
            $result = [];
            foreach ($this->repository->words($id) as $word) {
                if ($word['archived']) $result[] = $word['english'];
            }
            return $result;
        } catch (Throwable $error) {
            throw new RuntimeException('Export failed', 0, $error);
        }
    }
}
