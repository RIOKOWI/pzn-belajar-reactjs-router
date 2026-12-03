import { useNavigate } from "react-router"

export default function Home(){
    const navigate = useNavigate(); // membuat object

    function handleClick(){ // membuat func untuk implemen path ke dalam object navigate
        navigate({
            pathname: "/data",
        });
    }

    return (
        <>
        <h1>Home</h1>
        <p>Welcome To Home Page</p>
        <button onClick={handleClick}>Go to Data Page</button>{/* panggil func untuk pindah page */}
        </>
    )
}