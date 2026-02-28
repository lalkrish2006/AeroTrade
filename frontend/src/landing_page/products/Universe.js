import React from "react";

function Universe() {
  return (
    <div className="container mt-5 text-center">
      <h1 className="fs-3 mb-4 ">The Zerodha Universe</h1>
      <p className="mb-5">
        Extend your trading and investment experience even further with our
        partner platforms
      </p>
      <div className="row mt-5">
        <div className="col-4 p-3">
          <div className="mb-5">
            <a href="">
              <img
                src="media/images/zerodhaFundhouse.png"
                style={{ height: "40px" }}
              />
              <p
                className=" mt-3 "
                style={{
                  fontSize: "12px",
                  color: "#b3b2af",
                  fontWeight: "600",
                }}
              >
                Our asset management venture <br /> that is creating simple and
                transparent index <br /> funds to help you save for your goals.
              </p>
            </a>
          </div>
          <div>
            <a href="">
              <img
                src="media/images/streakLogo.png"
                style={{ height: "50px" }}
              />
              <p
                className=" mt-3 "
                style={{
                  fontSize: "12px",
                  color: "#b3b2af",
                  fontWeight: "600",
                }}
              >
                Systematic trading platform <br />
                that allows you to create and backtest <br /> strategies without
                coding.
              </p>
            </a>
          </div>
        </div>
        <div className="col-4 p-3">
          <div className="mb-5">
            <a href="">
              <img
                src="media/images/sensibullLogo.svg"
                style={{ height: "40px" }}
              />
              <p
                className=" mt-3 "
                style={{
                  fontSize: "12px",
                  color: "#b3b2af",
                  fontWeight: "600",
                }}
              >
                Options trading platform that lets you <br />
                create strategies, analyze positions, and examine <br /> data
                points like open interest, FII/DII, and more.
              </p>
            </a>
          </div>
          <div>
            <a href="">
              <img
                src="media/images/smallcaseLogo.png"
                style={{ height: "50px" }}
              />
              <p
                className=" mt-3 "
                style={{
                  fontSize: "12px",
                  color: "#b3b2af",
                  fontWeight: "600",
                }}
              >
                Thematic investing platform <br /> that helps you invest in
                diversified <br />
                baskets of stocks on ETFs.
              </p>
            </a>
          </div>
        </div>
        <div className="col-4 p-3">
          <div className="mb-5">
            <a href="">
              <img
                src="media/images/goldenpiLogo.png"
                style={{ height: "50px" }}
              />
              <p
                className=" mt-3 "
                style={{
                  fontSize: "12px",
                  color: "#b3b2af",
                  fontWeight: "600",
                }}
              >
                Investment research platform <br /> that offers detailed
                insights on stocks, <br /> sectors, supply chains, and more.
              </p>
            </a>
          </div>
          <div>
            <a href="">
              <img
                src="media/images/dittoLogo.png"
                style={{ height: "45px" }}
              />
              <p
                className=" mt-3 "
                style={{
                  fontSize: "12px",
                  color: "#b3b2af",
                  fontWeight: "600",
                }}
              >
                Personalized advice on life <br /> and health insurance. No spam{" "}
                <br /> and no mis-selling.
              </p>
            </a>
          </div>
        </div>
        <button
          className="p-2 mt-3 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup for free
        </button>
      </div>
    </div>
  );
}

export default Universe;
