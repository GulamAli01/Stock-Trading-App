import React from 'react'

const Education = () => {
  return (
    <div className='container' style={{padding:"0px 1.2rem 7.5rem"}}>
      <div className="row">
        <div className="col-6">
          <img src="media\images\education.svg" alt="" style={{width: "80%"}} />
        </div>
        <div className="col-6">
          <h2 className='fs-4' style={{ color: "#424242", margin: "0px 0px 1.2" }}>Free and open market education</h2>
          <p style={{ color: "#666666", margin: "16px 0px 15px", fontSize: "1.1rem", lineHeight: "1.7" }}>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
          <a href="#" className='text-decoration-none fw-semibold' style={{ fontSize: "1rem" }}>Varsity <i class="fa-solid fa-arrow-right-long"></i></a>
          <p style={{ color: "#666666", margin: "30px 0px 15px", fontSize: "1.1rem", lineHeight: "1.7" }}>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
          <a href="#" className='text-decoration-none fw-semibold' style={{ fontSize: "1rem" }}>TradingQ&A <i class="fa-solid fa-arrow-right-long"></i></a>
        </div>
      </div>
    </div>
  )
}


export default Education