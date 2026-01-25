import { resetMockData } from '../services/mockData';
import { showSuccessMsg } from '../services/event-bus.service';

export function About() {
    
    function handleResetData() {
        if (confirm('This will reset all data to the demo defaults. Are you sure?')) {
            resetMockData();
            showSuccessMsg('Demo data has been reset. Please refresh the page.');
            setTimeout(() => {
                window.location.reload();
            }, 1500);
        }
    }
    
    return (
        <div className="about-page">
            <div className="about-content">
                <h1>About Sheeply</h1>
                
                <section className="about-section">
                    <h2>What is Sheeply?</h2>
                    <p>
                        Sheeply is a comprehensive herd management application designed specifically 
                        for sheep farmers and breeders. Our mission is to simplify herd documentation 
                        and improve breeding decisions through intelligent matching algorithms.
                    </p>
                </section>

                <section className="about-section">
                    <h2>Key Features</h2>
                    <ul>
                        <li><strong>Sheep Management:</strong> Track individual sheep with detailed records including tag numbers, birth dates, health status, and more.</li>
                        <li><strong>Family Trees:</strong> Maintain complete lineage information to understand relationships within your herd.</li>
                        <li><strong>Intelligent Matching:</strong> Our algorithm prevents inbreeding by identifying compatible breeding pairs while avoiding parent and sibling relationships.</li>
                        <li><strong>Statistics Dashboard:</strong> Get real-time insights about your herd's health, demographics, and breeding potential.</li>
                        <li><strong>Mobile Friendly:</strong> Access your data anywhere with our tablet-optimized interface.</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>Benefits</h2>
                    <ul>
                        <li>Organized, easy-to-track data replacing complex spreadsheets</li>
                        <li>Healthier herd through prevention of birth defects</li>
                        <li>Improved genetics leading to better herd growth</li>
                        <li>Simple interface designed for non-technical users</li>
                        <li>Complete breeding history and statistics</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>Version</h2>
                    <p>Sheeply v1.0.0 - Frontend Demo</p>
                    <p><em>This is a frontend demonstration using mock data. All data is stored locally in your browser.</em></p>
                </section>

                <section className="about-section">
                    <h2>Demo Data</h2>
                    <p>If you want to reset all data back to the original demo data:</p>
                    <button onClick={handleResetData} className="btn-reset">
                        Reset to Demo Data
                    </button>
                </section>

                <section className="about-section">
                    <h2>Contact</h2>
                    <p>For questions or feedback, please contact us at: <strong>info@sheeply.com</strong></p>
                </section>
            </div>
        </div>
    );
}