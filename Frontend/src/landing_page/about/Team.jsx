import React from 'react'

const Team = () => {
  return (
    <div className='container' style={{paddingBottom: "50px"}}>
      <div className="row" style={{ paddingTop: "5rem" }}>
        <h2 className="text-center" style={{ color: "#424242", fontWeight: "500"}}>People</h2>
      </div>

      <div className='row' style={{ paddingTop: "5rem" }}>
        <div className="col-6 text-center" style={{paddingLeft: "4rem"}}>
         <img src="media\images\nithinKamath.jpg" alt="CEO Image" className='rounded-circle' style={{width: "18.4rem", height: "18.4rem", marginBottom: "10px"}}/>
         <h5>Nithin Kamath</h5>
         <p className='my-3'>Founder, CEO</p>
        </div>
        <div className="col-md-6" style={{paddingRight: "4rem"}}>
          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}> He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}>Playing basketball is his zen.</p>
          <p style={{margin: "1rem 0 1rem", color: "#424242", fontSize: "1.05rem", lineHeight: "1.7"}}>Connect on <a className='text-decoration-none' href="">Homepage</a> / <a className='text-decoration-none' href="">TradingQnA</a> / <a className='text-decoration-none' href="">Twitter</a></p>
        </div>
      </div>
    </div>
  )
}

export default Team