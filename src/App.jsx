import BritlexIcon from "./assets/Britlex.png";
import BusinessIcon from "./assets/business.png";
import LearnIcon from "./assets/learn.png";
import GoalsIcon from "./assets/goals.png";
import KeyboardIcon from "./assets/keyboard.png";
import TestIcon from "./assets/test.png";
import WebinarIcon from "./assets/webinar.png";
import ContactIcon from "./assets/contact.png";
import HouseIcon from "./assets/house.png";
import PodcastIcon from "./assets/podcast.png";
import LessonIcon from "./assets/lesson.png";
import LigthIcon from "./assets/light.png";

const App = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div>
      <header className="header">
        <div className="header-container container">
          <nav className="nav">
            <img src={BritlexIcon} alt="Banner" />
            <ul className="header-list">
              <li className="header-item">
                <a className="header-link" onClick={() => scrollToSection("home")}>Home</a>
              </li>
              <li className="header-item">
                <a className="header-link" onClick={() => scrollToSection("skills")}>Skills</a>
              </li>
              <li className="header-item">
                <a className="header-link" onClick={() => scrollToSection("about")}>About us</a>
              </li>
              <li className="header-item">
                <a className="header-link" onClick={() => scrollToSection("pricing")}>Pricing</a>
              </li>
              <li className="header-item">
                <a className="header-link" onClick={() => scrollToSection("contact")}>Contacts</a>
              </li>
            </ul>

            <button className="header-btn">Let's Talk</button>
          </nav>
        </div>
      </header>

      <section className="intro" id="home">
        <div className="intro-container container">
          <div className="intro-left">
            <h1 className="intro-title">Learn Any Foreign Language</h1>
            <img src={LigthIcon} className="light" />
            <p className="intro-text">
              With our teachers who write a program for each student, you will
              be able to make your first sketch after the first lesson.
            </p>
            <button className="intro-btn">Get started</button>
          </div>
          <div className="intro-right">
            <img src={LearnIcon} />
          </div>
        </div>
      </section>

      <section className="skills" id="skills">
        <div className="skills-container container">
          <h2 className="skills-title">Skills</h2>
          <div className="skills-content">
            <div className="skills-cards">
              <div className="skills-card-speak">
                <img src={GoalsIcon} className="skills-icon" alt="Speaking" />
                <h4 className="card-title">Speaking</h4>
                <p className="card-text">
                  Improve your English skills and confidence. Live classes and
                  interactive lessons online. 20% extra free for a limited time
                  only.
                  <br />
                  <br />
                  Learn English online and improve your skills through our
                  high-quality courses and resources – all designed for adult
                  language learners.
                </p>

                <button className="card-btn">Learn more</button>
              </div>
              <div className="skills-card">
                <img src={KeyboardIcon} className="skills-icon" alt="Writing" />
                <h4 className="card-title">Writing</h4>
                <p className="card-text">
                  One of the most important and extensive areas of natural
                  science, the science that studies substances, also their
                  composition.
                </p>

                <button className="card-btn">Learn more</button>
              </div>
              <div className="skills-card">
                <img src={HouseIcon} className="skills-icon" alt="Reading" />
                <h4 className="card-title">Reading</h4>
                <p className="card-text">
                  Perception and response actions of the user resulting from the
                  use and/or upcoming use of the product, system or service.
                </p>

                <button className="card-btn">Learn more</button>
              </div>
              <div className="skills-card skills-card-listening">
                <img src={PodcastIcon} className="skills-icon" alt="Listening" />
                <h4 className="card-title">Listening</h4>
                <p className="card-text">
                  Here you can find activities to practise your listening skills.
                  Listening will help you to improve your understanding.
                </p>

                <button className="card-btn">Learn more</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-container container">
          <div className="about-left">
            <h2 className="about-title">About us</h2>
            <p className="about-text">
              The model offers a framework for discussing problems related to
              the user's experience, as well as possible ways and means of
              solving them.
            </p>
            <div className="about-stats">
              <div className="about-stat">
                <h3 className="about-number">800+</h3>
                <p className="about-label">Students</p>
              </div>
              <div className="about-stat">
                <h3 className="about-number">18+</h3>
                <p className="about-label">Teachers</p>
              </div>
              <div className="about-stat">
                <h3 className="about-number">6</h3>
                <p className="about-label">Foreign languages</p>
              </div>
            </div>
          </div>
          <div className="about-right">
            <img src={BusinessIcon} className="about-img" alt="About us" />
          </div>
        </div>
      </section>

      <section className="pricing" id="pricing">
        <div className="pricing-container container">
          <h2 className="pricing-title">Pricing</h2>
          <div className="pricing-cards">
            <div className="pricing-card">
              <img src={TestIcon} className="pricing-icon" alt="Self-study" />
              <h3 className="pricing-name">Self-study online course</h3>
              <p className="pricing-text">
                Start learning English online in live classes with qualified EC
                teachers and students from all over the world.
              </p>
              <button className="pricing-btn">£5.99 per month</button>
            </div>
            <div className="pricing-card">
              <img src={WebinarIcon} className="pricing-icon" alt="Live online" />
              <h3 className="pricing-name">Live online classes</h3>
              <p className="pricing-text">
                Interactive group classes with expert teachers. Free trial less
                than 30 days.
              </p>
              <button className="pricing-btn">£12.99 per month</button>
            </div>
            <div className="pricing-card">
              <img src={ContactIcon} className="pricing-icon" alt="Personal tuition" />
              <h3 className="pricing-name">Personal Tuition</h3>
              <p className="pricing-text">
                Online one-to-one classes at your own pace with the teacher of
                your choice.
              </p>
              <button className="pricing-btn">£20.99 per month</button>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-container container">
          <div className="contact-left">
            <img src={ContactIcon} className="contact-img" alt="Contact" />
          </div>
          <div className="contact-right">
            <h2 className="contact-title">Contact Us</h2>
            <p className="contact-text">
              Discover your current English level by taking our free online test.
            </p>
            <div className="contact-form">
              <input className="contact-input" placeholder="Enter Your E-mail" />
              <button className="contact-btn">Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container container">
          <img src={BritlexIcon} alt="Britlex" className="footer-logo" />
          <p className="footer-text">Terms and Conditions • Privacy Policy • Cookie Policy</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
