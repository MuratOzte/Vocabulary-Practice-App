#[derive(Debug)]
pub enum ExportError { Forbidden, Storage(String) }
pub struct Deck { pub tenant_id: String }
pub struct Word { pub english: String, pub archived: bool }
pub trait Repository {
    fn load(&self, id: &str) -> Result<Option<Deck>, ExportError>;
    fn words(&self, id: &str) -> Result<Vec<Word>, ExportError>;
}
pub struct DeckExporter<R> { pub repository: R }
impl<R: Repository> DeckExporter<R> {
    pub fn export(&self, tenant: &str, id: &str) -> Result<Vec<String>, ExportError> {
        let deck = match self.repository.load(id)? {
            Some(deck) => deck,
            None => return Ok(Vec::new()),
        };
        if deck.tenant_id != tenant { return Err(ExportError::Forbidden); }
        let words = self.repository.words(id)?;
        Ok(words.into_iter().filter(|word| !word.archived).map(|word| word.english).collect())
    }
}
