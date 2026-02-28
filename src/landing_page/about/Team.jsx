export default function Team() {
  return (
    <>
      <div className="container mb-5">
        <div className="row p-5 mt-3 mb-3">
          <h1 className="text-center fs-4">People</h1>
        </div>

        <div
          className="row  mt-4 text-muted"
          style={{ lineHeight: "1.8", fontSize: "1.2em" }}
        >
          <div className="col-2"></div>
          <div className="col-4 p-2 text-center">
            <img
              src="media/images/nithinKamath.jpg"
              style={{ borderRadius: "100%", width: "70%" }}
              alt=""
            />
            <h4 className="mt-5 mb-4">Nithin Kamath</h4>
            <h6>Founder,CEO</h6>
          </div>

          <div className="col-4 p-2 fs-5">
            <p>
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.

            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC). 
            </p>
            <p>
              Playing
              basketball is his zen. 
            </p>
            <p>  
              Connect on <a href="" style={{textDecoration:'none'}}>Homepage</a> / <a href="" style={{textDecoration:'none'}}>TradingQnA</a> / <a href="" style={{textDecoration:'none'}}>Twitter</a>
            </p>
          </div>
          <div className="col-2"></div>
        </div>
      </div>
    </>
  );
}
