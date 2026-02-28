export default function Hero() {
  return (
    <>
      <section className="container-fluid" id="support-hero">
        <div className="p-5" id="support-wrapper">
            <h1 className="fs-3">Support Portal</h1>
            <a href="">Track Tickets</a>
        </div>

        <div className="row">
            <div className="col-1"></div>
            <div className="col-5 p-5 ">
                <h1 className="fs-3">Search for an answer or browse help topics to create a ticket</h1>
                <input className="mt-3 mb-4" type="text" placeholder="Eg. how do i activate F&O,why is my order getting rejected..."/>
                <a className="mx-1" href="">Track account opening</a>
                <a className="mx-1" href="">Track segment activation</a>
                <a className="mx-1" href="">Intraday margins</a><br />
                <a className="mx-1" href="">Kite user manual</a>
            </div>
            <div className="col-1"></div>
            <div className="col-5 p-5">
                <h1>Featured</h1>
                <ol style={{lineHeight:'2.5'}}>
                    <li><a href="">Current Takeovers and Delisting - January 2024</a></li>
                    <li><a href="">Latest Intraday leverages - MIS & CO</a></li>
                </ol>
                
            </div>
        </div>
      </section>
    </>
  );
}
