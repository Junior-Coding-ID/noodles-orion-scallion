# BUKTI-SUBMIT — noodles-v1

- Slug: `u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27`
- Status: **BELUM submit, BELUM push** — build lokal saja, sesuai instruksi.
  File ini bukti build + tes, bukan bukti submit ke make.fun.
- Tanggal build: 12 Des 2026 (WIB)

## Entry persis (171 karakter, batas 199)

```
I'm your noodle packet: at 2:13 a.m. you boiled me as your star chart lay open and my broth fogged your glasses; one star for choosing me over sleep: Orion was a scallion.
```

## Cara build (bertahap)

1. `main.ts` v1 — Node-only (hanya `node:fs` + `node:path`, tanpa dependensi),
   menulis entry ke `/output/entry.txt` (direktori bisa di-override lewat
   `OUTPUT_DIR` untuk tes lokal), self-check panjang ≤199, satu baris,
   tanpa whitespace pinggir.
2. Tes v1 di `/tmp/noodles-v1-test1`: lolos, `171/199 chars`, 1 baris,
   file 172 byte (171 + newline).
3. EDIT perkuat `main.ts` (entry tidak diubah): hitung code point, guard
   eksak 171 karakter, tolak tab/CR/LF, wajib ASCII printable, wajib titik
   akhir, anchor brief (`noodle packet`, `one star`), dan verifikasi
   read-back byte-for-byte setelah menulis.
4. Tes 2x setelah edit, direktori segar:
   - Run 1: `OUTPUT_DIR=/tmp/noodles-v1-run1 node main.ts`
     → `wrote /tmp/noodles-v1-run1/entry.txt (171/199 chars, verified)`
   - Run 2: `OUTPUT_DIR=/tmp/noodles-v1-run2 node main.ts`
     → `wrote /tmp/noodles-v1-run2/entry.txt (171/199 chars, verified)`
   - `diff` kedua `entry.txt`: kosong (IDENTICAL); `cmp`: byte-identical.
   - sha256 keduanya sama:
     `b03bc7369e1286c360f999e87aed0fe90b637f28410cf5e637d7b04fe745c2f4`
   - Cek Python independen: isi file = entry persis + `\n`, 171/199, 1 baris.

## File

- `main.ts` — program (entry + self-check + tulis `/output/entry.txt` + read-back verify)
- `README.md` — badge entry 171/199, slug, cara run
- `LICENSE` — MIT
- `BUKTI-SUBMIT.md` — file ini

## Belum dilakukan

- Submit ke make.fun: belum.
- Push GitHub: belum.
