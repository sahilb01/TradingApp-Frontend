export default function RightSection({imageUrl,productName,productDescription,learnMore}){
    return (
        <>
            <div className="container">
            <div className="row p-5">
                
                
                <div className="col-5 p-5 mt-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div>
                        <a href={learnMore}>Learn More <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i></a>
                    </div>
                </div>

                <div className="col-1"></div>

                <div className="col-5 ">
                    <img src={imageUrl} alt="" width="620" height="487"/>
                </div>

                <div className="col-1">

                </div>
            </div>
        </div>
        </>
    )
}