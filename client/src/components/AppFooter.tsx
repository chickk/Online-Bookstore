import '../assets/css/AppFooter.css'
import '../assets/css/global.css'
import {Link} from "react-router-dom";
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faInfoCircle, faEnvelope, faMapMarkerAlt} from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faTwitter } from '@fortawesome/free-brands-svg-icons';


function AppFooter(){
return(
    <footer className="container">
        <section className="links">
            <Link to="/" className="button">
                <FontAwesomeIcon icon={faInfoCircle}/>
                <span>&nbsp;about</span>
            </Link>
            <Link to="/" className="button">
                <FontAwesomeIcon icon={faEnvelope}/>
                <span>&nbsp;contact</span>
            </Link>
            <Link to="/" className="button">
                <FontAwesomeIcon icon={faMapMarkerAlt}/>
                <span>&nbsp;directions</span>
            </Link>
        </section>
        <section className="copyright">
            <span style={{ color: "white", marginLeft: "20em"}}>© 2024 TheBookOasis. All rights reserved.</span>
        </section>
        <section className="social-media-icons">
            <Link to="/" className="button">
                <FontAwesomeIcon icon={faFacebook}/>
            </Link>
            <Link to="/" className="button">
                <FontAwesomeIcon icon={faTwitter}/>
            </Link>
        </section>
    </footer>
)
}
export default AppFooter;
