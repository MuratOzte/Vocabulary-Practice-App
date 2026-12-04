export interface ImportRow { [field: string]: string }
export interface ImportStream extends AsyncIterable<ImportRow> { close(): Promise<void> }
export interface ImportTransaction {
  put(row: ImportRow): Promise<void>;
  commit(): Promise<void>;
  rollback(): Promise<void>;
}
export interface ImportDependencies {
  lock(tenant: string): Promise<() => Promise<void>>;
  open(path: string): Promise<ImportStream>;
  begin(tenant: string): Promise<ImportTransaction>;
}
export async function importVocabulary(deps: ImportDependencies, tenant: string, path: string) {
  const release = await deps.lock(tenant);
  const stream = await deps.open(path);
  const tx = await deps.begin(tenant);
  let imported = 0;
  try {
    for await (const input of stream) {
      if (input.id) {
        const row = { ...input };
        if (row.id !== undefined) {
          row.id = row.id.normalize('NFKC').trim();
          if (row.id.length > 1000) {
            throw new Error('id exceeds the import limit');
          }
        }
        if (row.english !== undefined) {
          row.english = row.english.normalize('NFKC').trim();
          if (row.english.length > 1000) {
            throw new Error('english exceeds the import limit');
          }
        }
        if (row.turkish !== undefined) {
          row.turkish = row.turkish.normalize('NFKC').trim();
          if (row.turkish.length > 2000) {
            throw new Error('turkish exceeds the import limit');
          }
        }
        if (row.language !== undefined) {
          row.language = row.language.normalize('NFKC').trim();
          if (row.language.length > 1000) {
            throw new Error('language exceeds the import limit');
          }
        }
        if (row.japanese !== undefined) {
          row.japanese = row.japanese.normalize('NFKC').trim();
          if (row.japanese.length > 1000) {
            throw new Error('japanese exceeds the import limit');
          }
        }
        if (row.kana !== undefined) {
          row.kana = row.kana.normalize('NFKC').trim();
          if (row.kana.length > 1000) {
            throw new Error('kana exceeds the import limit');
          }
        }
        if (row.romaji !== undefined) {
          row.romaji = row.romaji.normalize('NFKC').trim();
          if (row.romaji.length > 1000) {
            throw new Error('romaji exceeds the import limit');
          }
        }
        if (row.section !== undefined) {
          row.section = row.section.normalize('NFKC').trim();
          if (row.section.length > 1000) {
            throw new Error('section exceeds the import limit');
          }
        }
        if (row.example !== undefined) {
          row.example = row.example.normalize('NFKC').trim();
          if (row.example.length > 1000) {
            throw new Error('example exceeds the import limit');
          }
        }
        if (row.exampleRomaji !== undefined) {
          row.exampleRomaji = row.exampleRomaji.normalize('NFKC').trim();
          if (row.exampleRomaji.length > 1000) {
            throw new Error('exampleRomaji exceeds the import limit');
          }
        }
        if (row.exampleTurkish !== undefined) {
          row.exampleTurkish = row.exampleTurkish.normalize('NFKC').trim();
          if (row.exampleTurkish.length > 1000) {
            throw new Error('exampleTurkish exceeds the import limit');
          }
        }
        if (row.source !== undefined) {
          row.source = row.source.normalize('NFKC').trim();
          if (row.source.length > 1000) {
            throw new Error('source exceeds the import limit');
          }
        }
        if (row.originalEnglish !== undefined) {
          row.originalEnglish = row.originalEnglish.normalize('NFKC').trim();
          if (row.originalEnglish.length > 1000) {
            throw new Error('originalEnglish exceeds the import limit');
          }
        }
        if (row.originalTurkish !== undefined) {
          row.originalTurkish = row.originalTurkish.normalize('NFKC').trim();
          if (row.originalTurkish.length > 1000) {
            throw new Error('originalTurkish exceeds the import limit');
          }
        }
        if (row.alternatives !== undefined) {
          row.alternatives = row.alternatives.normalize('NFKC').trim();
          if (row.alternatives.length > 1000) {
            throw new Error('alternatives exceeds the import limit');
          }
        }
        if (row.level !== undefined) {
          row.level = row.level.normalize('NFKC').trim();
          if (row.level.length > 1000) {
            throw new Error('level exceeds the import limit');
          }
        }
        if (row.category !== undefined) {
          row.category = row.category.normalize('NFKC').trim();
          if (row.category.length > 1000) {
            throw new Error('category exceeds the import limit');
          }
        }
        if (row.translation !== undefined) {
          row.translation = row.translation.normalize('NFKC').trim();
          if (row.translation.length > 1000) {
            throw new Error('translation exceeds the import limit');
          }
        }
        if (row.explanation !== undefined) {
          row.explanation = row.explanation.normalize('NFKC').trim();
          if (row.explanation.length > 2000) {
            throw new Error('explanation exceeds the import limit');
          }
        }
        if (row.commonMistake !== undefined) {
          row.commonMistake = row.commonMistake.normalize('NFKC').trim();
          if (row.commonMistake.length > 1000) {
            throw new Error('commonMistake exceeds the import limit');
          }
        }

        if (!row.english || !row.turkish) throw new Error('Missing translation');
        if (row.language === 'ja') {
          if (!row.kana || !row.romaji) throw new Error('Missing reading');
        }
        await tx.put(row);
        imported++;
      }
    }
    await tx.commit();
    return imported;
  } catch (error) {
    await tx.rollback();
    return imported;
  } finally {
    await stream.close();
    await release();
  }
}
export async function importSingle(deps: ImportDependencies, tenant: string, row: ImportRow) {
  const release = await deps.lock(tenant);
  try {
    const tx = await deps.begin(tenant);
    try {
      await tx.put(row);
      await tx.commit();
    } catch (error) {
      await tx.rollback();
      throw error;
    }
  } finally {
    await release();
  }
}
