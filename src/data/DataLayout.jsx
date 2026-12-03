import { Outlet } from "react-router";

export default function DataLayout(){
    return(

        <>
        <div>
            <h1>Header</h1>
        </div>
        <div>
            <ul>
                {/* implement anchor <a> tidak best practice karna setiap pindah page ngereload terus */}
                <li><a href="/data/products">Product</a></li> 
                <li><a href="/data/customers">Customer</a></li>
                <li><a href="/data/sellers">Sellers</a></li>
            </ul>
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