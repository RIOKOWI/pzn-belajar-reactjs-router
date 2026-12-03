# ReactJS Router
[https://docs.google.com/presentation/d/1qoLY7h6c-CC6-fwKO9heCcLdEagiFPB6GycVpDXPUKA](https://docs.google.com/presentation/d/1qoLY7h6c-CC6-fwKO9heCcLdEagiFPB6GycVpDXPUKA)


# Pengenalan Single Page Application
## Client atau Server Side
- Saat kita membuat Web, terdapat dua pilihan yang bisa kita pilih, CSR (Client Side Render) atau SSR (Server Side Render)
- Saat kita menggunakan Frontend Framework seperti React, biasanya pilihan pertama adalah menggunakan CSR (Client Side Render)
- Hal ini menjadikan bagian Server tidak menangani halaman Web lagi dan tidak perlu membuat halaman HTML lagi, semua dikerjakan di Client oleh React
- Secara otomatis CSR akan semakin cepat dibandingkan SSR, karena komunikasi ke Server bisa dibuat minimal dan data yang dikirim/diterima tidak terlalu besar


## Diagram Server Side Render
[https://docs.google.com/presentation/d/1qoLY7h6c-CC6-fwKO9heCcLdEagiFPB6GycVpDXPUKA/edit?slide=id.g3263a4b8f91_0_204#slide=id.g3263a4b8f91_0_204](https://docs.google.com/presentation/d/1qoLY7h6c-CC6-fwKO9heCcLdEagiFPB6GycVpDXPUKA/edit?slide=id.g3263a4b8f91_0_204#slide=id.g3263a4b8f91_0_204)

## Diagram Client Side Render
[https://docs.google.com/presentation/d/1qoLY7h6c-CC6-fwKO9heCcLdEagiFPB6GycVpDXPUKA/edit?slide=id.g3263a4b8f91_0_210#slide=id.g3263a4b8f91_0_210](https://docs.google.com/presentation/d/1qoLY7h6c-CC6-fwKO9heCcLdEagiFPB6GycVpDXPUKA/edit?slide=id.g3263a4b8f91_0_210#slide=id.g3263a4b8f91_0_210)


## Multi Page Application
- Sebelumnya, ketika belajar React Dasar, kita membuat banyak sekali halaman HTML, dan tiap halaman HTML menampilkan component React
- Hal ini artinya walaupun aplikasi yang sudah kita buat adalah CSR, namun tetap Multi Page
- Problem dengan MPA (Multi Page Application) adalah, setiap berganti halaman, maka Browser akan menjalankan ulang program React nya dari awal lagi
- Hal ini menyebabkan walaupun sudah menggunakan CSR, namun kemungkinan tidak optimal karena harus di load ulang semuanya ketika berpindah halaman

## Single Page Application
- Kebalikan dari MPA, adalah SPA (Single Page Application), dimana kita hanya membuat satu halaman HTML
- Nanti halaman itu yang akan menerima semua request, dan isi halamannya akan berubah sesuai dengan request yang diminta oleh User atau sesuai response dari Server
- Keuntungan dari SPA adalah perpindahan halaman lebih cepat, karena hanya mengubah isi content saja, tidak harus me-load ulang seluruh halaman lagi
- Namun sayangnya, secara default, React tidak mendukung SPA dengan baik
- Kita harus lakukan semuanya secara manual jika ingin mengganti-ganti isi dari halaman, dan itu sangat rumit dilakukan

---

# Router Library
## Router Library
- Salah satu hal yang bisa kita lakukan dibanding mengganti-ganti halaman secara manual, adalah menggunakan library khusus untuk itu, yaitu Router Library
- Router Library adalah library yang digunakan agar Component yang ditampilkan bisa berbeda-beda tergantung dari URL yang diakses
- Dengan begitu, kita bisa fokus membuat Component untuk halaman, tidak perlu memikirkan lagi kompleksitas bagaimana cara melakukan routing (menentukan Component mana yang ditampilkan untuk URL yang diakses)
- Untungnya, banyak sekali Router Library yang tersedia untuk React


## React Router
- Ada banyak sekali Router Library yang bisa kita gunakan untuk React
- [https://react.libhunt.com/libs/router/react](https://react.libhunt.com/libs/router/react)
- Namun pada materi ini, kita akan menggunakan salah satu Router Library yang populer, yaitu adalah React Router
- [https://reactrouter.com/](https://reactrouter.com/)
- React Router adalah salah satu library untuk routing yang opensource dan saat ini sangat populer digunakan di ekosistem React
- [https://github.com/remix-run/react-router](https://github.com/remix-run/react-router)


---


# Setup
## Setup
- Berbeda Saat dengan MPA, ketika membuat SPA, kita cukup membuat satu halaman html sebagai entry point (titik masuk) semua request
- Nanti, penentuan komponen mana yang akan ditampilkan, diurus oleh React Router

## BrowserRouter
- Ketika menggunakan React Router, saat membuat melakukan render komponen menggunakan React, kita bisa bungkus aplikasi React kita menggunakan komponen BrowserRouter 
- [https://api.reactrouter.com/v7/functions/react_router.BrowserRouter.html](https://api.reactrouter.com/v7/functions/react_router.BrowserRouter.html)

contoh di file :
- [src\main.jsx](src\main.jsx)
