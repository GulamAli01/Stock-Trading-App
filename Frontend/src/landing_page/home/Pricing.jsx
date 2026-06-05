import React from 'react'

const Pricing = () => {
  return (
    <div className='container' style={{padding:"0px 1.2rem 7.5rem"}}>
      <div className="row">
        <div className="col-4">
          <h2 className='fs-4' style={{color: "#424242",margin: "0px 0px 1.2"}}>Unbeatable pricing</h2>
          <p style={{color: "#666666", margin: "16px 0px 15px", fontSize: "1.1rem", lineHeight: "1.7"}}>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
          <p><a href="#" className='text-decoration-none' style={{fontWeight: "500", color: "#387ed1"}}>See pricing <i class="fa-solid fa-arrow-right-long"></i></a></p>
        </div>
        <div className="col-2"></div>
        <div className="col-6">
          <div className="row text-center">
            <div className="col p-3 border">
              <h1 className='mb-3'>&#8377;0</h1>
              <p>Free equity delivery and <br /> direct mutual funds</p>
            </div>
            <div className="col p-3 border">
              <h1 className='mb-3'>&#8377;20</h1>
              <p>Intraday andF&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing