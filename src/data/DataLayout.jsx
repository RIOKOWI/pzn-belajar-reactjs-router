import { Outlet } from "react-router";

export default function DataLayout(){
    return(

        <>
        <div>
            <h1>Header</h1>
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