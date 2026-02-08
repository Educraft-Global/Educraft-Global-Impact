import Hero from "../components/home-components/Hero";
import FocusGrid from"../components/home-components/FocusGrid";
import WelcomeSection from"../components/home-components/WelcomeSection";
import ProgramFeatures from"../components/home-components/ProgramFeatures";
import CallToAction from"../components/home-components/CallToAction";

const Home = () => {
    return(
        <section className="">
            <Hero />
            <FocusGrid />
            <WelcomeSection />
            <ProgramFeatures />
            <CallToAction />
        </section>
    )
};

export default Home;