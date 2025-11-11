// home-page.tsx
import './HomePage.css';

function HomePage() {
    return (
        <>
            {/* Section Hero */}
            <section className="hero-section">
                <img 
                    src="/logo.svg" 
                    alt="Sahaira Hair Logo" 
                    className="hero-logo"
                />
                <h1 className="hero-title">SAHAIRA HAIR</h1>
                <p className="hero-subtitle">L'ÉLÉGANCE INSPIRÉE PAR L'AFRIQUE</p>
                <button className="cta-button">SHOP OUR COLLECTION</button>
            </section>

            {/* Section Collections */}
            <section className="collections-section">
                <div className="collection-card">
                    <img 
                        src="/images/lagos.jpg" 
                        alt="Lagos Collection" 
                        className="collection-image"
                    />
                    <div className="collection-info">
                        <h2 className="collection-name">LAGOS</h2>
                        <p className="collection-label">COLLECTION</p>
                    </div>
                </div>

                <div className="collection-card">
                    <img 
                        src="/images/accra.jpg" 
                        alt="Accra Collection" 
                        className="collection-image"
                    />
                    <div className="collection-info">
                        <h2 className="collection-name">ACCRA</h2>
                        <p className="collection-label">COLLECTION</p>
                    </div>
                </div>

                <div className="collection-card">
                    <img 
                        src="/images/nairobi.jpg" 
                        alt="Nairobi Collection" 
                        className="collection-image"
                    />
                    <div className="collection-info">
                        <h2 className="collection-name">NAIROBI</h2>
                        <p className="collection-label">COLLECTION</p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default HomePage;