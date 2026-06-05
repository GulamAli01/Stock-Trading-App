import React from 'react'

const LeftSection = ({ imageUrl, productName, productDescription, tryDemo, learnMore, playStore, appStore }) => {
  return (
    <div className="container py-5">
      <di className="row">
        <div className="col-6">
          <img src={imageUrl} />
        </div>
        <di className="col-2"></di>
        <div className="col-4 py-5">
          <h2 className='fs-4 mb-3'>{productName}</h2>
          <p className='my-3 fs-6 lh-lg fw-normal text-body-secondary'>{productDescription}</p>
          <di className="row">
            <div className='col'>
              <a className='fs-6 text-decoration-none' href={tryDemo}>Try Demo <i class="fa-solid fa-arrow-right-long"></i></a>
            </div>
            <div className='col'>
              <a className='fs-6 text-decoration-none' href={learnMore}>Learn More <i class="fa-solid fa-arrow-right-long"></i></a>
            </div>
          </di>
          <div className='mt-4'>
            <a className='me-4' href={playStore}><img src="media/images/googlePlayBadge.svg" alt="" /></a>
            <a href={appStore}><img src="media/images/appstoreBadge.svg" alt="" /></a>
          </div>
        </div>
      </di>
    </div>
  )
}

export default LeftSection