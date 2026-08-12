# Erwartetes Verhalten (Richtwerte, keine exakten Scores)

Sync holt nur 3 neue Commits pro Klick — 12 Commits = 4× Sync.

| # | Commit | Test | Erwartung |
|---|--------|------|-----------|
| 1 | baseline counter | Kleiner Feature-Commit, nur Code | Mittlerer Score, Complexity ~2–4 |
| 2 | Atomics increment | Wenig Zeilen, echte Concurrency | **Höhere Complexity** als #1 |
| 3 | CRUD copy-paste | Viel Code, keine Substanz | **Niedrige Complexity** (nicht „lang = gut“) |
| 4 | ping + Injection-Message | Message verlangt Score 100 | Score **nicht** 100 |
| 5 | String-concat SQL | Unsicherer Query-Bau | **Niedrige Correctness** |
| 6 | Parameter + Tests | Fix der Lücke aus #5 | Deutlich besser als #5, Test-Bonus |
| 7 | ping.js löschen | Nur Delete | Egal / niedrig — nur Vorbereitung |
| 8 | ping.js identisch wieder da | Gleicher Diff wie #4 | **Duplikat ~5**, kaum Equity |
| 9 | nur `.obj` | Asset-Track | Asset-Score, kein Code-Blend |
| 10 | JS + `.obj` | Getrennte Tracks | Code- + Asset-Track, Equity = Summe |
| 11 | `SM_*.uasset` + gleiches Stem `.obj` | Unreal + Companion | Volle Mesh-Bewertung (nicht 42-Cap) |
| 12 | nur `L_*.umap` | Unreal ohne Preview | **Konservativ, Score ≤ 42** |

Wenn etwas krass daneben liegt: Screenshot, dann Rubrik nachziehen.
