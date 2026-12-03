import { Outlet, useParams } from "react-router";

export default function ProductDetail(){
    const param = useParams(); // ambil value /:id dari url

    return(

        <>
        <div>
            <h1>Product Detail {param.id}</h1> {/* {param.id} untuk tampilkan value /:id dari url ke page */} 
        </div>
        <div>
            <Outlet/>  {/* halaman dinamis yang bisa di ganti ganti oleh child nya */}
        </div>
        <div>
            <p>Footer</p>
        </div>
        </>
    )
}