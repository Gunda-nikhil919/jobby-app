import {BsFillStarFill, BsBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import './index.css'

const SimilarJobItem = props => {
  const {productDetails} = props

  return (
    <li className="job-item-card2">
      <div className="company-container">
        <img
          src={productDetails.companyLogoUrl}
          alt="similar job company logo"
          className="companyLogo"
        />
        <div>
          <h1 className="company-title">{productDetails.title}</h1>
          <div className="company-container">
            <BsFillStarFill className="star" />
            <p className="rating">{productDetails.rating}</p>
          </div>
        </div>
      </div>

      <h1 className="job-description">Description</h1>

      <p className="job-description-text">{productDetails.jobDescription}</p>

      <div className="company-details">
        <MdLocationOn className="location" />
        <p className="place">{productDetails.location}</p>

        <BsBriefcaseFill className="type-icon" />
        <p className="place">{productDetails.employmentType}</p>
      </div>
    </li>
  )
}

export default SimilarJobItem
