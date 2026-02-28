export default function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return <>
        <div className="container mt-2">
            <div className="row p-5">
                <div className="col-5 p-5">
                    <img src={imageUrl} alt="" />
                </div>
                <div className="col-2"></div>
                <div className="col-5 p-5 mt-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div>
                        <a href={tryDemo} style={{marginRight:'60px'}}>Try Demo <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i></a>
                        <a href={learnMore}>Learn More <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i></a>

                    </div>
                    <div className="mt-4">
                    <a href={googlePlay} style={{marginRight:'20px'}}><img src="media/images/googlePlayBadge.svg" alt="" /></a>
                    <a href={appStore}><img src="media/images/appstoreBadge.svg" alt="" /></a>
                    </div>
                </div>
            </div>
        </div>
  </>;
}
