# React Todo Lab

Bu proje, ayni Todo uygulamasini iki farkli state yonetimi yaklasimi ile ogrenmek icin hazirlandi:

- Context API
- Zustand

Uygulamadaki tum temel ozellikler:

- Todo ekleme
- Todo silme
- Todo guncelleme
- Todo arama
- Filtreleme (`Hepsi`, `Aktif`, `Tamamlanan`)
- Sayfa yenilense bile verileri saklama (`localStorage`)

Arayuz genel olarak Tailwind CSS ile stillendi.

## Baslangic

### 1) Kurulum

```bash
npm install
```

### 2) Gelistirme modunda calistirma

```bash
npm run dev
```

### 3) Production build

```bash
npm run build
```

### 4) Lint

```bash
npm run lint
```

## Ogrenme Odakli Mimari

### 1) Giris noktasi

- `src/main.jsx`: React uygulamasini baslatir.
- `src/App.jsx`: Context ve Zustand versiyonlari arasinda gecis yapar.

`App.jsx` icinde secili versiyon da `localStorage`'a yazilir. Yani refresh atinca son secim korunur.

### 2) Ortak UI

- `src/components/TodoBoard.jsx`

Bu dosya iki mimari icin de ortak arayuzdur. Aksiyonlari prop olarak alir:

- `addTodo`
- `removeTodo`
- `updateTodo`
- `toggleTodo`

Filtreleme mantigi da burada:

- `all`: tum todolar
- `active`: tamamlanmayanlar
- `completed`: tamamlananlar

### 3) Context API versiyonu

- `src/context/TodoContext.jsx`
- `src/components/ContextTodoVersion.jsx`

Burada global state React Context ile yonetilir. `useLocalStorage` hook'u ile todolar saklanir.

### 4) Zustand versiyonu

- `src/store/useZustandTodoStore.js`
- `src/components/ZustandTodoVersion.jsx`

Burada Zustand store kullanilir. `persist` middleware sayesinde todo listesi otomatik localStorage'a yazilir.

### 5) Custom hooklar

- `src/hooks/useLocalStorage.js`
- `src/hooks/useDebounce.js`

`useLocalStorage`: State degisince localStorage'a kaydeder.

`useDebounce`: Arama kutusunda her tusa basista degil, kisa bir gecikme ile filtreleme yapar.

## Tailwind Kullanim Notu

Bu projede Tailwind, Vite plugin ile aktif edildi:

- `@tailwindcss/vite` plugin'i `vite.config.js` icinde tanimli.
- `src/index.css` icinde `@import 'tailwindcss';` var.

Bu yapida ekstra `tailwind.config.js` olmasa da temel Tailwind siniflari calisir.

## Neden Iki Ayrı Versiyon?

Amac, ayni problemi iki farkli yolla gormek:

- Context API: React'in yerlesik cozumunu anlamak icin.
- Zustand: Daha az boilerplate ile global state nasil yazilir gormek icin.

Bu sayede state yonetim tercihlerini daha bilincli yapabilirsin.

## Kucuk Ogrenme Odevleri

Proje uzerinde pratik icin su adimlari deneyebilirsin:

1. `Active` filtresine bir badge ekle (`Aktif: X`).
2. Bos liste durumunda daha acik bir mesaj yaz.
3. Enter'a basinca yeni todo ekleme davranisini degistir (ornegin bosluk kontrolu).
4. Tum todolari temizle butonu ekle.
