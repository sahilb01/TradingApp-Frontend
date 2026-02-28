export default function Universe() {
  return (
    <>
      <div className="container">
        <div className="row p-5 text-center">
          <h1>The Zerodha Universe</h1>
          <p className="text-muted">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>

          <div className="col-4 p-3 mt-3">
            <img
              src="media/images/smallcaseLogo.png"
              width="199"
              height="52"
              alt=""
            />
            <p className="text-muted small mt-2">Thematic investing platform</p>
          </div>
          <div className="col-4 p-3 mt-3">
            <img
              src="media/images/zerodhaFundhouse.png"
              width="199"
              height="52"
              alt=""
            />
            <p className="text-muted small mt-2">
              Our asset management venture that is creating simple and
              transparent index funds to help you save for your goals.
            </p>
          </div>
          <div className="col-4 p-3 mt-3">
            <img
              src="media/images/streakLogo.png"
              width="199"
              height="52"
              alt=""
            />
            <p className="text-muted small mt-2">
              Systematic trading platform that allows you to create and backtest
              strategies without coding.
            </p>
          </div>

          <div className="col-4 p-3 mt-3">
            <img src="media/images/sensibullLogo.svg" width="199"
              height="52" alt="" />
            <p className="text-muted small mt-2">
              Options trading platform that lets you create strategies, analyze
              positions, and examine data points like open interest, FII/DII,
              and more.
            </p>
          </div>
          <div className="col-4 p-3 mt-3">
            <img src="media/images/dittoLogo.png" width="199"
              height="52" alt="" />
            <p className="text-muted small mt-2">
              Personalized advice on life and health insurance. No spam and no
              mis-selling. Sign up for free
            </p>
          </div>
          <div className="col-4 p-3 mt-3">
            <img src="media/images/goldenpiLogo.png" alt="" />
            <p className="text-muted small mt-2">Bonds Trading platform</p>
          </div>
          <button className="mt-5 p-2 btn btn-primary fs-5 mb-5" style={{width:"20%",margin:'0 auto'}}>Signup Now</button>
        </div>
      </div>
    </>
  );
}
