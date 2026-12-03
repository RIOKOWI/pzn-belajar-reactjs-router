import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

export default function ProductSearch(){
    const [searchParam] = useSearchParams(); // call search param
    const navigate = useNavigate(); // buat object untuk use navigate

    const [search, setSearch] = useState(searchParam.get("search") || ""); // bikin state dengan default state ambil dari value state jika tidak ada kosong


    function handleSearch(){
        if (search) { // jika ada value search
            navigate({
                pathname:"/data/products/search", // navigasi url ke sini
                search: `?search=${search}` // dan tambahkan search param sesuai value yang di isi user
            })
        }
    }

    return (
        <>
        <h1>Search Product</h1>
        <input value={search} onChange={e => setSearch(e.target.value)}/> {/* set value search lalu masukan ke state */}
        <button onClick={handleSearch}>Search</button>         {/* trigger func */}

        <p>
            Kamu nyari produk: {searchParam.get("search")} {/* ambil & tampilkan value dari inputan user */}
        </p>
        </>
    )
}