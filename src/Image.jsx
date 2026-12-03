import { useParams } from "react-router"

export default function Image(){
    const param = useParams(); {/* ambil value star segment dari url */}

    return (
        <>        
        <h1>Image : {param['*']}</h1> {/* tampilkan value star segment dari object param */}
        <p>Foto Resbob di penjaruy</p>
        </>

    )
}