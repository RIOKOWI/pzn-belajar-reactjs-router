import { Link, Outlet } from "react-router";

export default function DataLayout(){
    return(

        <>
        <div>
            <h1>Header</h1>
        </div>
        <div>
            <ul>
                {/* implement anchor <a> tidak best practice karna setiap pindah page ngereload terus */}
                {/* <li><a href="/data/products">Product</a></li> 
                <li><a href="/data/customers">Customer</a></li>
                <li><a href="/data/sellers">Sellers</a></li> */}

                {/* Link Element best practice untuk pindah halaman */}
                <li><Link to="/data/products">Products</Link></li> 
                <li><Link to="/data/customers">Customers</Link></li>
                <li><Link to="/data/sellers">Sellers</Link></li>

                <li><Link to={{ 
                    pathname:"/data/products",
                    search:"?category=shoes",
                    hash:"#right",
                    // url nya akan menjadi : http://localhost:5173/data/products?category=shoes#right, ketika di klik 
                }}>Product Shoe Url</Link></li>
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