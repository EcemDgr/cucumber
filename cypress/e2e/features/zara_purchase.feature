Feature: Zara urun satin alma testi

Background:
  Given Kullanici Zara ana sayfasina gider
  When Kullanici cerezleri reddeder

Scenario: Kadin tisort kategorisinden urun satin alma
  When Kullanici hamburger menuye tiklar
  When Kullanici Kadin kategorisini secer
  When Kullanici Tisort kategorisine gider
  When Kullanici "Interlok Kisa Kollu T-Shirt" urununu secer
  When Kullanici S bedenini secer
  When Kullanici urunu sepete ekler
  When Kullanici alisveris sepetini gorur
  When Kullanici misafir olarak satin alma adimina devam eder
  Then Kullanici odeme adiminda oldugunu gorur



