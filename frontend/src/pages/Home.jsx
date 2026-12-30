import treks from '../data/trek'
import TrekCard from '../components/TrekCard'
import "../styles/home.css";
import SectionHeading from '../components/SectionHeading';
function Home() {
    return (
        <>
        <section style={{ padding: '60px 40px' }}>
            <h1>Walk the Himalaya with GangaTrek</h1>
            <p>Book treks and gear your gear in one place.</p>
        </section>


        <section className="popular-treks">
            
            <SectionHeading
                label="02 - Routes"
                title="More ways up"
                linkText="All routes →"
                linkTo="/routes"
                />
            <div className="trek-grid">
                {treks.map(trek => (
                    <TrekCard key={trek.id} trek={trek} />
                ))}
            </div>
            </section>
            </>
            );
        }
    


export default Home