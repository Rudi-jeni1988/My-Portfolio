import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './sections/Home';
import About from './sections/About';
import Skill from './sections/Skill';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Home />
                <About />
                <Skill />
                <Services />
                <Experience />
                <Projects />
                <Education />
                <Contact />
            </main>
            <Footer />
        </>
    );
}

export default App;
