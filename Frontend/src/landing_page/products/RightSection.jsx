import React from 'react'

const RightSection = ({imageUrl,productName, productDescription, learnMore}) => {
  return (
    <div className="container py-5">
      <di className="row">
        <div className="col-4 " style={{padding:"7.8rem 0"}}>
          <h2 className='fs-3 mb-3'>{productName}</h2>
          <p className='my-3 fs-6 lh-lg fw-normal text-body-secondary'>{productDescription}</p>
          <di className="row">
            <div>
              <a className='fs-6 text-decoration-none' href={learnMore}>Learn More <i class="fa-solid fa-arrow-right-long"></i></a>
            </div>
          </di>
        </div>
         <di className="col-2"></di>
        <div className="col-6">
          <img style={{maxWidth: "100%", border: "none"}} src={imageUrl} />
        </div>
      </di>
    </div>
  )
}

export default RightSection