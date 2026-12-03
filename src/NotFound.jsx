import { useParams } from "react-router"

export default function NotFound(){
    const param = useParams(); {/* ambil value star segment dari url */}

    return (
        <>
        <h1>Not Found Page Kocak</h1>
        <p>tidak ada route : {param['*']}</p> {/* tampilkan value star segment dari object param */}
        </>
    )
}