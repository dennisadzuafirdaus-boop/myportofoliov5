# Design: Font, Warna Teks, dan Tombol

Arah: netral dengan satu warna aksen hijau pinus. Semua warna solid, tanpa gradien.

## 1. Font

| Peran                      | Font                | Weight   |
| -------------------------- | ------------------- | -------- |
| Heading                    | Bricolage Grotesque | 600, 700 |
| Body, label, tombol, input | Source Sans 3       | 400, 600 |

```bash
npm install @fontsource-variable/bricolage-grotesque @fontsource-variable/source-sans-3
```

```ts
// src/main.tsx
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-sans-3";
import "./styles/tokens.css";
```

### Skala teks

| Elemen          | Ukuran                      | Line height | Weight | Letter spacing |
| --------------- | --------------------------- | ----------- | ------ | -------------- |
| H1              | clamp(2.5rem, 5vw, 4rem)    | 1.05        | 700    | -0.02em        |
| H2              | clamp(1.75rem, 3vw, 2.5rem) | 1.15        | 700    | -0.015em       |
| H3              | 1.375rem                    | 1.3         | 600    | 0              |
| Body            | 1.0625rem                   | 1.65        | 400    | 0              |
| Kecil / caption | 0.9375rem                   | 1.5         | 400    | 0              |
| Tombol          | 1rem                        | 1           | 600    | 0              |

## 2. Warna Teks

| Token              | Light (di #FFFFFF) | Dark (di #121513) | Dipakai untuk        |
| ------------------ | ------------------ | ----------------- | -------------------- |
| `--text-primary`   | #1A1D1B            | #ecefec           | Heading, teks utama  |
| `--text-secondary` | #4A524D            | #B9C1BC           | Paragraf pendukung   |
| `--text-muted`     | #656D68            | #929A95           | Caption, placeholder |
| `--text-link`      | #1F5C45            | #8FD0A8           | Link                 |

## 3. Warna Tombol

### Light mode

| Varian    | Background | Teks    | Border    | Hover   | Active  |
| --------- | ---------- | ------- | --------- | ------- | ------- |
| Primary   | #1F5C45    | #FFFFFF | tidak ada | #174A37 | #113A2B |
| Secondary | transparan | #1A1D1B | #7C857F   | #EEF1EF | #E2E7E4 |
| Danger    | #A8322A    | #FFFFFF | tidak ada | #8A2821 | #72201B |

### Dark mode

| Varian    | Background | Teks    | Border    | Hover   | Active  |
| --------- | ---------- | ------- | --------- | ------- | ------- |
| Primary   | #8FD0A8    | #0E1F16 | tidak ada | #A6DCBB | #75BF92 |
| Secondary | transparan | #ecefec | #6B746E   | #1E2320 | #282E2A |
| Danger    | #F08A80    | #2A0D0A | tidak ada | #F4A49C | #E57368 |

## 4. Token CSS

```css
/* src/styles/tokens.css */
:root {
  --font-heading: "Bricolage Grotesque Variable", system-ui, sans-serif;
  --font-body: "Source Sans 3 Variable", system-ui, sans-serif;

  --bg: #ffffff;
  --text-primary: #1a1d1b;
  --text-secondary: #4a524d;
  --text-muted: #656d68;
  --text-link: #1f5c45;

  --btn-primary-bg: #1f5c45;
  --btn-primary-text: #ffffff;
  --btn-primary-hover: #174a37;
  --btn-primary-active: #113a2b;

  --btn-secondary-text: #1a1d1b;
  --btn-secondary-border: #7c857f;
  --btn-secondary-hover: #eef1ef;
  --btn-secondary-active: #e2e7e4;

  --btn-danger-bg: #a8322a;
  --btn-danger-text: #ffffff;
  --btn-danger-hover: #8a2821;
  --btn-danger-active: #72201b;
}

/* aktifkan dengan <html data-theme="dark"> */
:root[data-theme="dark"] {
  --bg: #121513;
  --text-primary: #ecefec;
  --text-secondary: #b9c1bc;
  --text-muted: #929a95;
  --text-link: #8fd0a8;

  --btn-primary-bg: #8fd0a8;
  --btn-primary-text: #0e1f16;
  --btn-primary-hover: #a6dcbb;
  --btn-primary-active: #75bf92;

  --btn-secondary-text: #ecefec;
  --btn-secondary-border: #6b746e;
  --btn-secondary-hover: #1e2320;
  --btn-secondary-active: #282e2a;

  --btn-danger-bg: #f08a80;
  --btn-danger-text: #2a0d0a;
  --btn-danger-hover: #f4a49c;
  --btn-danger-active: #e57368;
}

body {
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--text-primary);
  background: var(--bg);
}

h1,
h2,
h3 {
  font-family: var(--font-heading);
  text-wrap: balance;
}

h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: -0.02em;
}
h2 {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.015em;
}
h3 {
  font-size: 1.375rem;
  line-height: 1.3;
  font-weight: 600;
}

a {
  color: var(--text-link);
}

.btn {
  font: 600 1rem/1 var(--font-body);
  min-height: 44px;
  padding: 0 1.25rem;
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 150ms ease;
}
.btn:focus-visible {
  outline: 2px solid var(--text-link);
  outline-offset: 2px;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--btn-primary-bg);
  color: var(--btn-primary-text);
}
.btn-primary:hover:not(:disabled) {
  background: var(--btn-primary-hover);
}
.btn-primary:active:not(:disabled) {
  background: var(--btn-primary-active);
}

.btn-secondary {
  background: transparent;
  color: var(--btn-secondary-text);
  border-color: var(--btn-secondary-border);
}
.btn-secondary:hover:not(:disabled) {
  background: var(--btn-secondary-hover);
}
.btn-secondary:active:not(:disabled) {
  background: var(--btn-secondary-active);
}

.btn-danger {
  background: var(--btn-danger-bg);
  color: var(--btn-danger-text);
}
.btn-danger:hover:not(:disabled) {
  background: var(--btn-danger-hover);
}
.btn-danger:active:not(:disabled) {
  background: var(--btn-danger-active);
}
```

## 5. Aturan untuk Komponen React Bits

Banyak contoh di React Bits memakai warna bawaan ungu atau biru. Selalu timpa prop warnanya. Komponen berbasis canvas/WebGL umumnya tidak bisa membaca `var(--...)`, jadi kirim nilai hex:

```ts
// src/styles/palette.ts
export const palette = {
  light: { text: "#1A1D1B", accent: "#1F5C45", accentSoft: "#5E8C76" },
  dark: { text: "#ecefec", accent: "#8FD0A8", accentSoft: "#4F8A6A" },
} as const;
```

Nama prop berbeda di tiap komponen (`color`, `colors`, `glowColor`, dan lain-lain), jadi cek daftar props-nya.

- Jangan pakai gradien pada teks maupun tombol.
- Komponen `GradientText` dan `ShinyText` sebaiknya tidak dipakai untuk heading.
- Cukup satu efek animasi yang menonjol per halaman.
