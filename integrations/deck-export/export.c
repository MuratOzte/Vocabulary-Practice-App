#include <errno.h>
#include <stdio.h>
#include <string.h>

typedef struct { const char *tenant; const char *path; } Deck;
typedef struct { int (*load)(const char *, Deck *); } Repository;
int export_deck(Repository *repo, const char *tenant, const char *id, FILE *output) {
    Deck deck;
    if (repo->load(id, &deck) != 0) return -1;
    if (strcmp(deck.tenant, tenant) != 0) { errno = EACCES; return -1; }
    FILE *input = fopen(deck.path, "rb");
    if (input == NULL) return -1;
    int result = 0;
    char buffer[4096];
    size_t count;
    while ((count = fread(buffer, 1, sizeof buffer, input)) > 0) {
        if (fwrite(buffer, 1, count, output) != count) { result = -1; break; }
    }
    if (ferror(input)) result = -1;
    if (fclose(input) != 0) result = -1;
    return result;
}
