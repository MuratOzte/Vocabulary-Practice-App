local DeckExporter = {}
DeckExporter.__index = DeckExporter
function DeckExporter.new(repository)
  return setmetatable({repository = repository}, DeckExporter)
end
function DeckExporter:export(tenant, id)
  local deck = self.repository:load(id)
  if not deck then return {} end
  if deck.tenant_id ~= tenant then error('Forbidden') end
  local ok, words = pcall(function() return self.repository:words(id) end)
  if not ok then error(words) end
  local result = {}
  for _, word in ipairs(words) do
    if not word.archived then result[#result + 1] = word.english end
  end
  return result
end
return DeckExporter
