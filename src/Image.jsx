import { useParams } from "react-router"

export default function Image(){
    const param = useParams()

    return (
        <>
        <h1>Image : {param['*']}</h1>
        <p>Foto Resbob di penjaruy</p>
        </>

    )
}