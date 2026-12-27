# Şapkalı çocuk

Claude Code'da mesaj kutusunun yanında duran, Vietnam şapkalı, sinirli bir ASCII çocuk. Kollarını ve bacaklarını esnetir, çömelir, arada Vietnamca argo söylenir.

```
     /^\
   /     \
 /_________\
  ( ò   ó )
   \_ - _/
   /|   |\
    d   b
```

## Kurulum

Mac, Windows ve Linux'ta aynıdır. Terminalde sırayla çalıştırın (ya da bu sayfanın bağlantısını Claude'a verip "bunu kur" deyin):

```
claude plugin marketplace add pplumbus/sapkali-cocuk
claude plugin install sapkali-cocuk@sapkali-cocuk
```

Sonra yeni bir oturum açın.

- `claude` komutu bulunamazsa (yalnız masaüstü uygulaması kuruluysa) Claude, komutları kendi oturumunda `"$CLAUDE_CODE_EXECPATH"` ile çalıştırabilir.
- Claude Code 2.1.358 ile denendi. 2.1.319 bu çizim yerini tanımıyor; çocuk görünmezse önce Claude'u güncelleyin.
- Terminalde yalnız tam ekran düzeninde görünür: `/tui fullscreen`. Masaüstü uygulamasında Code sekmesinde görünür.
- Claude'un kendi buddy'si de duruyorsa `/buddy` yazıp "no buddy" seçin.

## Kaldırma

```
claude plugin uninstall sapkali-cocuk@sapkali-cocuk
```
