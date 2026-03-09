import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
export default function Hero(){
    // const navigate=useNavigate();
    return(
        <div className="container p-5 mb-5">
            <div className="row text-center" >
                <img src="media/images/homeHero.png" alt="Hero Image" className="mb-5" />
                <h1 className="mt-5">Invest in Everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <Link to="/signup">
                <button className="mt-5 p-2 btn btn-primary fs-5 mb-5" style={{width:"20%",margin:'0 auto'}}>Signup Now</button>
                </Link>
            </div>
        </div>
    )
}
