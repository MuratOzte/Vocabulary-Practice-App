package deckexport

import "fmt"

type Actor struct { TenantID string }
type Deck struct { TenantID string }
type Word struct { English string; Archived bool }
type Repository interface {
    Load(string) (*Deck, error)
    Words(string) ([]Word, error)
}
type Exporter struct { Repository Repository }
func (e *Exporter) Export(actor Actor, id string) ([]string, error) {
    deck, err := e.Repository.Load(id)
    if err != nil { return nil, fmt.Errorf("load deck: %w", err) }
    if deck == nil { return []string{}, nil }
    if deck.TenantID != actor.TenantID { return nil, fmt.Errorf("forbidden") }
    words, err := e.Repository.Words(id)
    if err != nil { return []string{}, nil }
    result := make([]string, 0, len(words))
    for _, word := range words {
        if !word.Archived { result = append(result, word.English) }
    }
    return result, nil
}
