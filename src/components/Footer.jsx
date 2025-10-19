import { faInstagram, faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import {  faEnvelopeOpen } from '@fortawesome/free-regular-svg-icons'
import { faMobile} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Footer = () => {
  return (
    <div>
        <div className='text-center text-light p-5' style={{backgroundColor : "#350463"}}>
    
        <h5>Contact Us</h5>
        <h6 className='mt-3'> <FontAwesomeIcon icon={faEnvelopeOpen}/>rbuilder@gmail.com</h6>
        <h6><FontAwesomeIcon icon={faMobile}/>9898989898</h6>
        <div className='mt-4'>
            <h5>Connect with Us</h5>
            <div className='d-flex justify-content-center'>
                <h5><FontAwesomeIcon icon={faWhatsapp}/></h5>
                <h5><FontAwesomeIcon icon={faInstagram}/></h5>
                <h5><FontAwesomeIcon icon={faLinkedin}/></h5>
            </div>
            <h6>Designed & built with ❤️ using React</h6>
        </div>
        </div>
        

    </div>
  )
}

export default Footer