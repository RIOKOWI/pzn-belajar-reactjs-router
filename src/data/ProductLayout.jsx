import { Outlet } from "react-router";

export default function ProductLayout(){
    return(

        <>
        <div>
            <h1>Product Detail</h1>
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