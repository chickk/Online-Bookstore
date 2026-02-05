import '../assets/css/global.css';
import '../assets/css/Home.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home-pages">
            <section className="welcome-text flow-content container dark-background">
                <h2 style={{ fontSize: '35px', marginTop: '20px' }}>
                    &nbsp;&nbsp;&nbsp;Encounter Your Literary Soulmate
                </h2>
                <p style={{ fontSize: '25px', marginTop: '20px' }}>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;at
                </p>
                <h2 style={{ color: 'rgb(0, 140, 255)', fontSize: '35px', marginTop: '20px' }}>
                    &nbsp;&nbsp;&nbsp;The Book Oasis
                </h2>
                <div className="button-container">
                    <Link
                        to="/categories/Fictions"
                        className="button-shop-now"
                        onClick={() => {
                            localStorage.setItem('lastSelectedCategory', 'Fictions');
                            window.dispatchEvent(new Event('storage'));
                            window.dispatchEvent(new Event('categoryChanged'));
                        }}>
                        SHOP NOW
                    </Link>
                    <Link
                        to="/categories/Fictions"
                        className="button-best-seller"
                        onClick={() => {
                            localStorage.setItem('lastSelectedCategory', 'Fictions');
                            window.dispatchEvent(new Event('storage'));
                            window.dispatchEvent(new Event('categoryChanged'));
                        }}>
                        BEST SELLER
                    </Link>
                </div>
                <div className="best-seller-img">
                    <img
                        src={require('../assets/images/categories/kafka.jpg')}
                        width="100px"
                        height="100px"
                        alt="Kafka On The Shore"
                        style={{ boxShadow: '4px 4px 10px rgba(0, 0, 0, 0.3)', borderRadius: "4px"}}
                    />
                </div>
                <p className="best-seller-title">
                    Kafka On The Shore<br />
                    &nbsp;by Haruki Murakami
                </p>
            </section>

            <section className="center-container">
                <div className="suggested-reading">
                    <p>Suggested Reading</p>
                </div>
            </section>

            <section className="suggested-reading-container">
                <div className="suggested-reading-container">
                    <button className="arrow-button" style={{ justifyContent: 'flex-start' }}>
                        <FontAwesomeIcon icon={faChevronLeft} className="icon" />
                    </button>
                    <div className="category-image-items">
                        <a>
                            <img src={require('../assets/images/categories/confession.jpg')} alt="Confession of A Mask" />
                            <div>Confessions of A Mask</div>
                        </a>
                        <a>
                            <img src={require('../assets/images/categories/waves.jpg')} alt="The Sound of Waves" />
                            <div>The Sound of Waves</div>
                        </a>
                        <a>
                            <img src={require('../assets/images/categories/cat.jpg')} alt="I Am a Cat" />
                            <div>I Am a Cat</div>
                        </a>
                        <a>
                            <img src={require('../assets/images/categories/farewell.jpg')} alt="Farewell My Concubine" />
                            <div>Farewell My Concubine</div>
                        </a>
                        <a>
                            <img src={require('../assets/images/categories/rose.jpg')} alt="Red Rose, White Rose" />
                            <div>Red Rose, White Rose</div>
                        </a>
                    </div>
                    <button className="arrow-button" style={{ justifyContent: 'flex-end' }}>
                        <FontAwesomeIcon icon={faChevronRight} className="icon" />
                    </button>
                </div>
            </section>
        </div>
    )
}

export default Home;
