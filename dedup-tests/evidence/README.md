# CODE-19 / CODE-21 — 8 test PR’ı

3 Aralık 2026 yerel kontrolü: 8/8 senaryo geçti, 90 etiketli kontrol tamamlandı; ayrıca mevcut core diff-context testlerinde 19/19 test geçti. Core build başarılı. Sekiz head TypeScript kaynak dosyası syntax açısından doğrulandı.

Bu sonuçlar gerçek Git snapshot’ları üzerinde AST extractor + prompt builder + dedup transport kontrolüdür. Canlı review orchestration, webhook ve model değerlendirmesi çalıştırılmadı. Tam seçilmiş dosya bağlamı ile yapılan transport kontrolleri ayrıca raporlanır; bunlar gerçek AST seçimiyle aynı metrik değildir. Karakter sayıları token sayısı değildir.

Fixturelar uygulamanın src dizinine eklenmez. Tüm PR’lar aynı izole test base branch’ine yöneliktir. Main üzerinde değişiklik yapılmaz.

| ID | Senaryo | Kontrol | Tam seçilmiş context karakter önce → sonra | Gerçek AST referans sayısı |
| --- | --- | ---: | --- | ---: |
| 01 | AST/diff overlap on both snapshots | 8 | 741 → 226 | 3 |
| 02 | Unchanged context with shifted line coordinates | 11 | 8091 → 3434 | 12 |
| 03 | Identical source at different owners and coordinates | 9 | 15363 → 7374 | 3 |
| 04 | Whitespace and exact source byte guards | 8 | 7690 → 3030 | 5 |
| 05 | Rename path and snapshot identity | 10 | 7685 → 6991 | 2 |
| 06 | Added and fully deleted snapshot coverage | 21 | 4196 → 119 | 3 |
| 07 | Unicode, CRLF and missing final newline | 10 | 7917 → 3690 | 3 |
| 08 | Chunk visibility, malformed diffs and partial-line siblings | 13 | 15646 → 7058 | 0 |

08 senaryosunda gerçek AST context’inde transport referansı oluşmadı; parçalı/sınırlı seçimin korunması rapora kaydedildi. Aynı Git diff üzerinde tam context verilerek chunk/malformed/partial-line korumaları ayrıca doğrulandı. Bu satır için gerçek AST tasarrufu iddia edilmez.

06 senaryosunda extractor doğrudan çağrıldığında deleted-file context’i üretildi. Gerçek review processor’ın silinen dosyayı review hedefi olarak seçtiği test edilmedi. Transport başarısı uçtan uca silinmiş dosya review kapsamı olarak yorumlanmamalı.

JSON dosyaları SHA provenance, raw diff, iki snapshot, üretimden alınan full prompt, AST diagnostics, referanslar ve assertion etiketlerini içerir. Başka revizyondaki yapay zekâ bu snapshot’ları tekrar çalıştırmalı ve sonuçları bu kayıtla karşılaştırmalıdır. Backend revision ve dirty durumu her JSON’da bulunur. Çalıştırma: [README](../README.md).
