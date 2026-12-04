# Deck export adapters

Each adapter exports active vocabulary from one deck through an injected repository.
The caller supplies the authenticated tenant. A missing deck returns an empty result;
a tenant mismatch must fail, and storage failures must remain distinguishable from an
empty deck. Archived vocabulary is excluded. C and C++ stream an already filtered deck
snapshot to a caller-owned output stream; input handles belong to the adapter.
These ports are independent integration examples and are not bundled into the browser app.
