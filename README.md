# Kamera na autku

Telefon na samochodziku RC wysyła obraz na żywo do przeglądarki telewizora (WebRTC).

1. Otwórz `https://czworka.github.io/autko` na telewizorze.
2. Zeskanuj kod QR telefonem i dotknij „Włącz kamerę”.

Na komputerze podgląd otwiera adres z końcówką `#tv`.

Edytuj `src.html`, a potem uruchom `build.js`, który tworzy `index.html`.
Parowanie idzie przez publiczny serwer PeerJS, obraz bezpośrednio między urządzeniami.
