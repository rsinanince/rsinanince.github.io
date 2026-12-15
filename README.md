# Sinan İnce Photography

Basit, tek sayfalık bir fotoğraf sitesi. Sunucu ya da derleme gerektirmez; GitHub Pages ile yayınlanır.

## Klasör yapısı

- `index.html`: sayfanın iskeleti ve yazıları (About, Contact)
- `style.css`: görünüm
- `app.js`: galeri ve büyütme penceresi
- `photos.js`: fotoğraf listesi (yeni fotoğraf eklemek için burayı düzenle)
- `foto/`: büyük fotoğraflar (`01.jpg`, `02.jpg` ...)
- `foto/thumb/`: galeride görünen küçük önizlemeler (aynı dosya adları)

## Yeni fotoğraf eklemek

1. Fotoğrafı iki boyutta hazırla: büyük hali (uzun kenarı en fazla 1600 piksel, panoramalar için 2400; JPEG) ve önizleme (900 piksel genişlik).
   Büyük hale sağ alta silik "© Sinan İnce" filigranı basılır, iki dosyaya da telif bilgisi (sahip adı, telif notu, e-posta) gömülür.
2. İkisini de aynı adla (örneğin `75.jpg`) `foto/` ve `foto/thumb/` klasörlerine yükle.
3. `photos.js` dosyasının başına şu satırı ekle (en yeni fotoğraf en üstte görünür):

   `{ file: "75", w: 900, h: 600, title: "", tags: ["Mountains"] },`
   (`tags` = hangi filtre başlıkları altında görüneceği; başlık listesi `photos.js` içindeki `CATEGORIES` satırındadır.)

   `w` ve `h`, önizlemenin piksel boyutudur.

Kolay yol: fotoğrafları bana ver, boyutlandırma, filigran, telif bilgisi ve ekleme işini ben yaparım.

## Fotoğraf çıkarmak

`photos.js` içinden ilgili satırı sil. İstersen dosyaları da `foto/` ve `foto/thumb/` klasöründen sil.

## Yazıları değiştirmek

About ve Contact metinleri `index.html` içindedir. Başlık ve e-posta adresi de orada.

## Önbellek (önemli)
Tarayıcılar dosyaları bir süre saklar; bu yüzden fotoğraf ekleyip çıkardıktan sonra `index.html` içindeki üç `?v=...` numarasını (style.css, photos.js, app.js) değiştirmek gerekir. Böyle yapılırsa ziyaretçiler eski listeyi görmez. (Bunu ben yaparım.)
