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
```
npm install react-router
```

contoh di file :
- [src\main.jsx](src\main.jsx)

---

# Routing
## Routing
- Routing adalah pemetaan antara URL path dan komponen yang akan ditampilkan
- Untuk melakukan Routing, kita bisa menggunakan komponen <Routes>
- [https://api.reactrouter.com/v7/functions/react_router.Routes.html](https://api.reactrouter.com/v7/functions/react_router.Routes.html)
- Dan untuk pemetaan tiap Routing nya, kita bisa gunakan komponen <Route>
- [https://api.reactrouter.com/v7/functions/react_router.Route.html](https://api.reactrouter.com/v7/functions/react_router.Route.html)


## Tugas
- Sekarang kita akan coba membuat Routing sederhana, kita akan tambahkan 2 buah komponen Home dan About
- Kita akan lakukan routing untuk path / ke Home
- Dan path /about ke About

## Nested Route
- Saat nanti kita membuat routing, kadang terdapat routing yang memiliki prefix yang sama
- Jika kita harus buat satu per satu, maka akan tidak efektif ketika pembuatan kode nya
- Untungnya, React Router mendukung Nested Route
- Kita bisa membuat komponen Route di dalam komponen Route, dan secara otomatis Route path di atasnya akan digunakan sebagai prefix path untuk child Route nya

## Tugas
- Sekarang kita akan coba buat komponen Product, Customer dan Seller
- Kita akan buat 3 route
- Route path /data/products ke Product
- Route path /data/customers ke Customer
- Route path /data/sellers ke Seller
- Kita akan buat menggunakan Nested Route

## Index Route
- Komponen Route memiliki atribut spesial bernama index
- Atribut ini digunakan sebagai default halaman index
- Ini biasanya digunakan untuk path awal, misal /, atau untuk nested path /data/…
- Contoh sebelumnya, saat kita membuka /data, maka tidak ada komponen yang ditampilkan, kita bisa tampilkan komponen yang kita mau dengan menggunakan Route index
- Misal, sekarang kita akan buat komponen Data



contoh di file :
- [src\Home.jsx](src\Home.jsx)
- [src\About.jsx](src\About.jsx)
- [src\data\Product.jsx](src\data\Product.jsx)
- [src\data\Customer.jsx](src\data\Customer.jsx)
- [src\data\Seller.jsx](src\data\Seller.jsx)
- [src\data\Data.jsx](src\data\Data.jsx)
- [src\main.jsx](src\main.jsx)

---

# Outlet
## Outlet
- Saat kita membuat halaman web, kadang beberapa halaman memiliki Layout yang sama. Misal header dan footer nya sama, namun isi content nya berbeda
- Sebenarnya kita bisa menggunakan JSX untuk melakukan ini dengan menggunakan children
- Namun, React Router memiliki cara yang lebih mudah, kita bisa membuat Route dengan component yang digunakan sebagai Layout
- Lalu kita bisa tambahkan Route di dalamnya yang digunakan sebagai children
- Namun kita tidak menggunakan children Props lagi, melainkan menggunakan Component Outlet
- [https://api.reactrouter.com/v7/functions/react_router.Outlet.html](https://api.reactrouter.com/v7/functions/react_router.Outlet.html)


## Tugas
- Sekarang kita akan coba buat komponen yang digunakan sebagai Layout dengan nama DataLayout. 
- Layout ini kita gunakan sebagai Layout untuk semua halaman Data

contoh di file :
- [src\data\DataLayout.jsx](src\data\DataLayout.jsx)
- [src\main.jsx](src\main.jsx)

---

# Route Param
## Route Param
- Saat kita membuat URL Path, kadang kita tidak membuat Path yang statis, kadang kita membuat Path yang dinamis
- Misal, kita ingin menambahkan id / kode pada Path, misal /products/123, dimana 123 adalah id dari Product
- Di React Router, kita juga bisa lakukan itu dengan menambah tanda : (titik dua) diikuti dengan nama param, misal /products/:id, id dianggap sebagai parameter dinamis
- Jika kita menggunakan /products/123, maka 123 akan dianggap sebagai data parameter id

## Tugas
- Kita akan tambahkan komponen ProductDetail, dimana komponen tersebut akan kita gunakan pada route path /data/products/:id


## useParams()
- Saat kita membuat Path yang dinamis, biasanya kita ingin mendapatkan informasi Path yang dinamis tersebut
- Seluruh dynamic param yang terdapat di URL Path secara otomatis akan disimpan dalam object, dan kita bisa mengambilnya menggunakan function useParams()
- [https://api.reactrouter.com/v7/functions/react_router.useParams.html](https://api.reactrouter.com/v7/functions/react_router.useParams.html)
- Misal, sekarang kita akan coba tambahkan useParams() pada komponen ProductDetail

## Multiple Route Param
- Kita bisa menambahkan dynamic param pada Path lebih dari satu
- Yang penting kita gunakan nama dynamic param yang berbeda, misal
- /users/:userId/addresses/:addressId
- Maka kita bisa dapatkan informasi userId dan addressId di Object hasil dari useParams()

contoh di file :
- [src\main.jsx](src\main.jsx)
- [src\data\ProductDetail.jsx](src\data\ProductDetail.jsx)

---

# Star Segment
## Star Segment
- Jika route path diakhiri dengan /* (star segment), maka itu akan cocok dengan karakter apapun, termasuk karakter / itu sendiri
- Misal, ketika kita memiliki path /files/*, maka itu akan cocok dengan /files/contoh dan /files/lagi/contoh
- Star segment juga bisa diambil diambil nilainya pada useParams()


## Tugas
- Misal sekarang kita akan coba membuat komponen Image dengan Path /images/*


## Star Segment sebagai Not Found Page
- Apa yang terjadi jika kita mengakses URL Path yang tidak tersedia di Router?
- Kita akan mendapatkan error bahwa tidak ada route yang cocok dengan path yang kita akses
- Salah satu yang biasa dilakukan di React Router adalah, kita bisa menambah star segment untuk path /* pada bagian bawah sebagai handler untuk halaman Not Found
- Sekarang kita akan coba buat komponen NotFound, dan registrasikan ke Route path /*


contoh di file :
- [src\Image.jsx](src\Image.jsx)
- [src\NotFound.jsx](src\NotFound.jsx)
- [src\main.jsx](src\main.jsx)

---
# Navigation
## Navigation
- Salah satu yang biasa kita lakukan saat membuat web, adalah berpindah dari satu halaman ke halaman yang lainnya
- Biasanya untuk perpindahan halaman, kita biasanya akan menggunakan Anchor Element, yaitu menggunakan tag <a>
- Namun permasalahannya adalah, ketika menggunakan Anchor Element, maka browser akan melakukan reload ke halaman baru, yang artinya halaman akan dimuat ulang, termasuk object React juga akan dibuat ulang semuanya
- Hal ini mungkin akan memperlambat proses perpindahan halaman

## Tugas
- Kita akan ubah komponen DataLayout agar di bagian atas terdapat menu menuju semua halaman data

## Link Element
- React Router menyediakan komponen Link
- Komponen Link ini digunakan sebagai pengganti Anchor Element
- Berbeda dengan Anchor Element, komponen Link ini tidak akan melakukan reload halaman
- [https://api.reactrouter.com/v7/functions/react_router.Link.html](https://api.reactrouter.com/v7/functions/react_router.Link.html)

## Link To
- Attribute to di komponen Link bisa menerima parameter Object, dimana terdapat attribute pathname, search dan hash
- Attribute pathname untuk lokasi path
- Attribute search untuk query parameter
- Attribute hash untuk #fragmen

## NavLink
- Salah satu yang biasa kita lakukan ketika membuat Link adalah, membedakan style Link yang sedang aktif dan yang tidak aktif
- Biasanya, kita lakukan pengecekan, jika URL path yang sedang dikunjungi sama dengan tujuan Link, maka kita ubah style nya menjadi aktif
- React Router menyediakan komponen khusus untuk mempermudah hal ini, cara penggunaannya sama seperti komponen Link, namun bedanya jika URL path saat ini sama dengan tujuan dari NavLink, maka secara otomatis NavLink akan menggunakan style a.active
- [https://api.reactrouter.com/v7/functions/react_router.NavLink.html](https://api.reactrouter.com/v7/functions/react_router.NavLink.html)


contoh di file :
- [src\main.jsx](src\main.jsx)
- [src\data\DataLayout.jsx](src\data\DataLayout.jsx)
- [src\assets\data.css](src\assets\data.css)

---

# Use Navigate
## Use Navigate
- Pada kasus tertentu, mungkin kita ingin melakukan navigasi dari satu halaman ke halaman lain menggunakan JavaScript
- Untuk melakukan ini, React Router menyediakan Hooks useNavigate()
- [https://api.reactrouter.com/v7/functions/react_router.useNavigate.html](https://api.reactrouter.com/v7/functions/react_router.useNavigate.html)
- useNavigate() akan mengembalikan function yang bisa kita gunakan untuk berpindah ke halaman lain
- [https://api.reactrouter.com/v7/interfaces/react_router.NavigateFunction.html](https://api.reactrouter.com/v7/interfaces/react_router.NavigateFunction.html)
- Kita bisa gunakan parameter Path
- [https://api.reactrouter.com/v7/interfaces/react_router.Path.html](https://api.reactrouter.com/v7/interfaces/react_router.Path.html)
- Atau number (untuk maju/mundur)

## Tugas
- Kita akan tambahkan tombol di halaman Home untuk menuju halaman Data

contoh di file :
- [src\Home.jsx](src\Home.jsx)

---

# Use Search Param
## Use Search Param
- Saat menggunakan URL, kadang kita akan memanfaatkan Query Parameter untuk mengirim data
- React Router menyediakan Hook useSearchParams() yang bisa kita gunakan untuk mendapatkan data Query Parameter
- [https://api.reactrouter.com/v7/functions/react_router.useSearchParams.html](https://api.reactrouter.com/v7/functions/react_router.useSearchParams.html)
- useSearchParams() akan mengembalikan Array yang berisi object URLSearchParams dan setter function nya
- [https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)


## Tugas
- Kita akan coba membuat halaman pencarian Product, data pencariannya akan kita kirim lewat Query Parameter
- Kita akan buat komponen untuk halaman /data/products/search



contoh di file :
- [src\data\ProductSearch.jsx](src\data\ProductSearch.jsx)
- [src\data\DataLayout.jsx](src\data\DataLayout.jsx)
- [src\main.jsx](src\main.jsx)


---

# Use Location
## Use Location
- Untuk mendapatkan URL saat ini, sebenarnya kita bisa menggunakan window.location.href
- Tapi React Router menyediakan Hook useLocation(), yang bisa digunakan untuk mendapatkan lokasi path saat ini
- [https://api.reactrouter.com/v7/functions/react_router.useLocation.html](https://api.reactrouter.com/v7/functions/react_router.useLocation.html)
- Hasil return dari useLocation() adalah object Location, sehingga kita bisa dapat informasi lengkap dari location, seperti path, query sampai ke #fragment
- [https://api.reactrouter.com/v7/interfaces/react_router.Location.html](https://api.reactrouter.com/v7/interfaces/react_router.Location.html)

## Tugas
- Kita akan coba tambahkan di footer komponen DataLayout, informasi location saat ini
- Sehingga setiap berpindah lokasi, kita bisa melihat lokasinya di footer

contoh di file :
- [src\data\DataLayout.jsx](src\data\DataLayout.jsx)