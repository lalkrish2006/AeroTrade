import React from "react";

function Hero() {
  return (
    <div className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="">Track Tickets</a>
      </div>
      <div className="p-3 row">
        <div className="p-3 mb-5 col-6">
          <h2>
            Search for an answer or browser help topics to create a ticket
          </h2>
          <input placeholder="Eg: how do i activate F&O, why is my order getting rejected..." />
          <br />
          <a href="">Track account opening</a>&nbsp;&nbsp;
          <a href="">Track segment activation</a>&nbsp;&nbsp;
          <a href="">Intraday margins</a>&nbsp;&nbsp;
          <br />
          <a href="">Kite user manual</a>
        </div>
        <div className="p-3 mb-5 col-6">
            <div className="" style={{marginLeft:"150px"}}>
                <h2>Featured</h2>
          <ol>
            <li>
              <a href="">Current Takeovers and Delisting - January 2026</a>
            </li>
            <li>
              <a href="">Latest Intraday Leverages - MIS & CO</a>
            </li>
          </ol>
            </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
