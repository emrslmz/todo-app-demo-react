# Todo App Demo - Dosya Dosya Aciklama

Bu dokuman, projedeki dosyalarin ne ise yaradigini, hangi teknolojilerin neden secildigini ve birbirleriyle nasil calistiklarini anlatir.

## 1) Proje Amaci

Bu proje, ayni Todo uygulamasini 2 farkli state yonetimi yaklasimi ile gostermek icin yazildi:

- Context API (React'in kendi cozumleri)
- Zustand (hafif bir global state kutuphanesi)

Her iki surumde de su ozellikler var:

- Todo ekleme (add)
- Todo silme (remove)
- Todo guncelleme (update)
- Todo arama (search)
- Sayfa yenilenince verinin kaybolmamasi (localStorage)

## 2) Klasor Yapisi

```txt
.
|- .vscode/
|  |- settings.json
|- public/
|  |- favicon.svg
|  |- icons.svg
|- src/
|  |- assets/
|  |  |- hero.png
|  |  |- react.svg
|  |  |- vite.svg
|  |- components/
|  |  |- ContextTodoVersion.jsx
|  |  |- TodoBoard.jsx
|  |  |- ZustandTodoVersion.jsx
|  |- context/
|  |  |- TodoContext.jsx
|  |- hooks/
|  |  |- useDebounce.js
|  |  |- useLocalStorage.js
|  |- store/
|  |  |- useZustandTodoStore.js
|  |- App.css
|  |- App.jsx
|  |- index.css
|  |- main.jsx
|- .gitignore
|- eslint.config.js
|- index.html
|- package-lock.json
|- package.json
|- README.md
|- vite.config.js
```

Notlar:

- `node_modules/` bagimliliklarin kurulu oldugu klasordur, kaynak kod degildir.
- `dist/` build sonucu olusan cikti klasorudur, otomatik uretilir.

## 3) Koku Dosyalari (Root)

### .gitignore
Ne yapiyor:
- Git'in takip etmemesi gereken dosyalari listeler (`node_modules`, `dist`, log dosyalari vb.).

Neden boyle:
- Gecici ve tekrar uretilebilir dosyalari repoya koymamak icin.

### package.json
Ne yapiyor:
- Projenin metadata, script ve bagimlilik bilgilerini tutar.
- Scriptler: `dev`, `build`, `lint`, `preview`.
- Bagimliliklar: `react`, `react-dom`, `zustand`.

Neden boyle:
- Vite + React gelistirme akisini hizli ve standard tutar.
- Zustand surumunu desteklemek icin ek olarak `zustand` var.

### package-lock.json
Ne yapiyor:
- Kurulan paketlerin tam versiyonlarini kilitler.

Neden boyle:
- Ekipte herkesin ayni bagimlilik agacini kullanmasini saglar.

### vite.config.js
Ne yapiyor:
- Vite konfigurasyonu.
- `@vitejs/plugin-react` plugin'i aktif.

Neden boyle:
- React dosyalarinda JSX/HMR gibi ozellikleri sorunsuz kullanmak icin.

### eslint.config.js
Ne yapiyor:
- Kod kalite kurallarini tanimlar.
- `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` kullanilir.
- `dist` klasoru linter disinda birakilir.

Neden boyle:
- Hook kurallari, Fast Refresh uyumu ve temel JS best practice kontrolu icin.

### index.html
Ne yapiyor:
- Uygulamanin tek HTML giris noktasi.
- `#root` elementi React'in mount noktasi.

Neden boyle:
- SPA (single page app) mantiginda React uygulamalari bu sekilde baslar.

### README.md
Ne yapiyor:
- Vite template'ten gelen genel aciklama dosyasi.

Neden boyle:
- Baslangicta template bilgisini verir. Istersen bu dosya proje ozeline gore guncellenebilir.

## 4) VS Code Ayari

### .vscode/settings.json
Ne yapiyor:
- Belirli bir terminal komutu icin auto-approve ayari tanimli.

Neden boyle:
- Siklikla kullanilan scaffold komutunu daha akici calistirmak icin.

## 5) Public Dosyalari

### public/favicon.svg
Ne yapiyor:
- Tarayici sekmesindeki ikon.

Neden boyle:
- Uygulamanin kimligini gosterir.

### public/icons.svg
Ne yapiyor:
- Template kaynakli icon sprite dosyasi.

Neden boyle:
- Varsa tekrar kullanilabilen ikonlari tek dosyada tutmak icin.

## 6) React Giris Dosyalari

### src/main.jsx
Ne yapiyor:
- React uygulamasini `#root` elementine render eder.
- `StrictMode` kullanir.

Neden boyle:
- Gelistirme asamasinda olasi yan etkileri/hatalari daha erken yakalamak icin.

### src/App.jsx
Ne yapiyor:
- Uygulamanin ana kabugu.
- Context API ve Zustand versiyonlari arasinda gecis yapar.
- Secili versiyonu `useLocalStorage('selected-version', 'context')` ile saklar.

Neden boyle:
- Ayni UI deneyimi icinde 2 state yonetimi yaklasimini yan yana karsilastirmak icin.
- Kullanici refresh yapsa bile son secili versiyon korunur.

## 7) Ortak UI Katmani

### src/components/TodoBoard.jsx
Ne yapiyor:
- Tum temel Todo arayuzunu render eder.
- Form ile ekleme yapar.
- Search input ile filtreler.
- Todo satirinda duzenleme/silme/toggle islemlerini yapar.
- `TodoRow` alt bileseni satir seviyesindeki UI ve edit mode'u yonetir.
- Arama icin `useDebounce` kullanir.

Neden boyle:
- UI kodunu tekrar etmemek icin.
- Ayni bileseni hem Context hem Zustand tarafindan verilen aksiyonlarla kullanarak, state kaynagini degistirip UI'yi sabit tutmak icin.
- Debounce ile her tus vurusunda pahali filtreleme yapmamak icin.

## 8) Context API Surumu

### src/components/ContextTodoVersion.jsx
Ne yapiyor:
- `TodoProvider` ile alt agaci sarar.
- `useTodoContext` ile `todos` ve actionlari alip `TodoBoard`'a aktarir.

Neden boyle:
- Presentational UI (`TodoBoard`) ile state baglama katmanini ayirmak icin.

### src/context/TodoContext.jsx
Ne yapiyor:
- `createContext` ile context olusturur.
- `TodoProvider` icinde tum todo state/actionlarini tanimlar.
- `useLocalStorage('todos-context', [])` ile kalicilik saglar.
- `useTodoContext` custom hook'u ile context'e guvenli erisim sunar.

Neden boyle:
- Kucuk/orta projelerde React'in kendi araci ile global state yonetimi icin iyi bir ornek.
- Provider disinda hook kullanimi gibi hatalari erken fail etmek icin guard (error throw) var.
- Actionlari tek yerde toplayarak bakimi kolaylastirmak icin.

## 9) Zustand Surumu

### src/components/ZustandTodoVersion.jsx
Ne yapiyor:
- Zustand store'dan secici fonksiyonlarla (`state => state.todos` vb.) veri/aksiyon ceker.
- Bunlari `TodoBoard`'a prop olarak verir.

Neden boyle:
- Bileseni store implementasyonundan bagimsiz, net bir API ile kullanmak icin.

### src/store/useZustandTodoStore.js
Ne yapiyor:
- `create` ile store olusturur.
- `persist` middleware ile `todos-zustand` anahtari altinda localStorage kaliciligi saglar.
- `add/remove/toggle/update` actionlarini tutar.

Neden boyle:
- Boilerplate'i az bir global state cozumunu gostermek icin.
- Persist middleware sayesinde localStorage entegrasyonunu cok az kodla cozmek icin.

## 10) Custom Hooklar

### src/hooks/useLocalStorage.js
Ne yapiyor:
- Verilen anahtardan localStorage okur.
- State degistikce localStorage'a JSON olarak yazar.
- Okuma/yazma hatalarinda fallback ile uygulamayi kirmaz.

Neden boyle:
- Tekrar eden localStorage kodunu merkezilesirmek icin.
- Hem App seviyesinde (secili surum) hem Context seviyesinde (todos) yeniden kullanmak icin.

### src/hooks/useDebounce.js
Ne yapiyor:
- Bir degeri belirli gecikmeden sonra guncellenmis olarak dondurur.
- `setTimeout` + cleanup ile calisir.

Neden boyle:
- Arama gibi input senaryolarinda gereksiz sik state/hesaplama guncellemelerini azaltmak icin.

## 11) Stil Dosyalari

### src/index.css
Ne yapiyor:
- Global stil ve font ayarlari.
- Sayfa genel arka plan, tipografi ve box-sizing tanimlari.

Neden boyle:
- Uygulama genelinde tutarli temel stil zemini kurmak icin.

### src/App.css
Ne yapiyor:
- Ana ekran, kartlar, butonlar, formlar, todo listesi ve responsive davranis stilleri.
- Kucuk bir giris animasyonu (`@keyframes enter`) ekler.

Neden boyle:
- Ogretici ama modern bir UI hissi vermek icin.
- Mobilde de kullanimi rahat olacak sekilde layout uyarlamak icin.

## 12) assets Klasoru

### src/assets/react.svg, src/assets/vite.svg, src/assets/hero.png
Ne yapiyor:
- Template'ten gelen gorsel varliklar.

Neden boyle:
- Simdiki uygulama bu dosyalari aktif kullanmiyor, ama ileride landing/branding alanlarinda degerlendirilebilir.

## 13) Mimari Ozet

Akim su sekilde ilerler:

1. `main.jsx` uygulamayi baslatir.
2. `App.jsx` hangi surumun gosterilecegini belirler.
3. Secilen surum (`ContextTodoVersion` veya `ZustandTodoVersion`) state'i baglar.
4. Ortak UI olan `TodoBoard` kullanici etkileşimlerini alir.
5. Aksiyonlar state'i gunceller ve localStorage'a yazilir.

Boylece:

- UI ortak kalir.
- State yonetimi degisebilir olur.
- Ogrenme amacli karsilastirma netlesir.

## 14) Neden Bu Yapiyi Sectik?

- Ogrenme odakli: Ayni problemi 2 farkli state araci ile gormek.
- Tekrar azaltma: Ortak UI bileseni sayesinde kod tekrarini azaltma.
- Kalicilik: Refresh sonrasi veri kaybi olmamasi.
- Bakim kolayligi: Hook, context, store ve component katmanlarini ayirarak okunabilirlik kazanma.

## 15) Gelistirme Icin Sonraki Dogal Adimlar

- Filtreleme sekmeleri eklemek (All, Active, Completed)
- Todo siralama veya drag-drop eklemek
- Unit/component testleri eklemek
- README'yi bu dokumanla uyumlu hale getirmek
