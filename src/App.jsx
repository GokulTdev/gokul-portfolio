import React, { useEffect, useMemo, useState } from "react";
import LovePageHero from "./LovePageHero.jsx";

import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import SocialLinks from "./assets/components/SocialLinks";

/* =========================================================
   CONSTANTS
========================================================= */

const PROFILE_IMAGE =
  "https://ik.imagekit.io/fybcdgl5m/Cric/IMG_20190116_092953_Bokeh.jpg";

const FALLBACK_IMAGE = PROFILE_IMAGE;

/* =========================================================
   SEO
========================================================= */

function useSEO(title, description) {
  useEffect(() => {
    document.title = title;

    let descriptionTag = document.querySelector(
      'meta[name="description"]'
    );

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.content = description;

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = window.location.href;
  }, [title, description]);
}

/* =========================================================
   IMAGE COMPONENT
========================================================= */

function SafeImage({
  src,
  alt,
  className = "",
  fallback = FALLBACK_IMAGE,
}) {
  const [image, setImage] = useState(src);

  return (
    <img
      src={image}
      alt={alt}
      className={className}
      onError={() => setImage(fallback)}
    />
  );
}

/* =========================================================
   SCROLL TO TOP
========================================================= */

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

/* =========================================================
   NAVBAR
========================================================= */

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Education", path: "/education" },
    { name: "Profession", path: "/profession" },
    { name: "Life", path: "/life" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <SafeImage
            src="https://ik.imagekit.io/fybcdgl5m/Cric/fag.jpg"
            alt="Gokul Thiruvenkatasamy"
            className="brand-image"
          />

          <div className="brand-text">
            <strong>GOKUL</strong>
            <span>THIRUVENKATASAMY</span>
          </div>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* =========================================================
   PAGE WRAPPER
========================================================= */

function Page({
  children,
  className = "",
}) {
  return (
    <main className={`page ${className}`}>
      {children}
    </main>
  );
}

/* =========================================================
   PAGE HERO
========================================================= */

function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  theme,
  className,
  imageClassName,
  children,
}) {
  return (
    <section className={`page-hero ${theme || ""} ${className || ""}`}>
      <div className="page-hero-overlay" />

      <div className="page-hero-content">
        <div className="page-hero-copy">
          <span className="eyebrow">{eyebrow}</span>

          <h1>{title}</h1>

          <p>{subtitle}</p>

          {children}
        </div>

        {image && (
          <div className="page-hero-image-wrap">
            <img
              src={image}
              alt={title}
              className={imageClassName || ""}
            // className="imageDown"
            />
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   SECTION HEADER
========================================================= */

function SectionHeader({
  eyebrow,
  title,
  text,
}) {
  return (
    <div className="section-header">
      <span className="eyebrow">{eyebrow}</span>

      <h2>{title}</h2>

      {text && <p>{text}</p>}
    </div>
  );
}

/* =========================================================
   ANIMATED CARD
========================================================= */

function AnimatedCard({
  icon,
  title,
  text,
  to,
  className = "",
  children,
}) {
  const content = (
    <>
      {icon && <div className="card-icon">{icon}</div>}

      <h3>{title}</h3>

      <p>{text}</p>

      {children}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`animated-card ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className={`animated-card ${className}`}>
      {content}
    </div>
  );
}

/* =========================================================
   HOME
========================================================= */

function Home() {
  useSEO(
    "Gokul Thiruvenkatasamy | Web Developer & Personal Website",
    "Official personal website of Gokul Thiruvenkatasamy — web developer, learner, sports enthusiast, chess player, music lover and sky gazer from Tamil Nadu."
  );

  return (
    <Page className="home-page">

      <section className="home-hero">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <div className="hero-content">

          <div className="hero-left">

            <span className="eyebrow">
              WEB DEVELOPER • LEARNER • PLAYER • DREAMER
            </span>

            <h1>
              Gokul
              <br />
              <span>Thiruvenkatasamy</span>
            </h1>

            <p className="hero-description">
              A personal space about my journey, education,
              profession, sports, chess, entertainment, nature,
              technology and the things that keep me curious.
            </p>

            <div className="hero-tags">
              <span>React</span>
              <span>Node.js</span>
              <span>MySQL</span>
              <span>Chess</span>
              <span>Cricket</span>
              <span>Sky Gazing</span>
            </div>

            <div className="hero-buttons">
              <Link
                to="/about"
                className="primary-button"
              >
                Explore My World →
              </Link>

              <Link
                to="/blogs"
                className="secondary-button"
              >
                Read My Blogs
              </Link>
            </div>

          </div>

          <div className="hero-profile">

            <div className="profile-ring ring-one" />
            <div className="profile-ring ring-two" />

            <div className="profile-card">

              <SafeImage
                src="https://ik.imagekit.io/fybcdgl5m/Cric/dp.heic"
                alt="Gokul Thiruvenkatasamy"
              // className="imageDown"
              />

              <div className="profile-card-info">
                <span>HELLO, I'M</span>
                <strong>GOKUL</strong>
                <small>Tamil Nadu, India</small>
              </div>

            </div>

          </div>

        </div>
      </section>

      <BirthdayCountdown />

      <section className="home-sections">

        <SectionHeader
          eyebrow="Explore"
          title="Different sides of me"
          text="Each part of this website has its own visual identity."
        />

        <div className="category-grid">

          <AnimatedCard
            icon="📚"
            title="Education"
            text="School, college, technical learning and the qualifications that shaped my journey."
            to="/education"
            className="education-card"
          />

          <AnimatedCard
            icon="💻"
            title="Profession"
            text="Web development, application support, testing, analytics and continuous learning."
            to="/profession"
            className="profession-card"
          />

          <AnimatedCard
            icon="🏏"
            title="Sports"
            text="Cricket, volleyball and badminton — competition, teamwork and enjoyment."
            to="/sports"
            className="sports-card"
          />

          <AnimatedCard
            icon="♟"
            title="Chess & Games"
            text="Chess, strategy, calculation, tactics and casual games."
            to="/games"
            className="chess-card"
          />

          <AnimatedCard
            icon="🎧"
            title="Entertainment"
            text="The kind of films, web series and music I enjoy and the qualities I look for in them."
            to="/entertainment"
            className="entertainment-card"
          />

          <AnimatedCard
            icon="🌌"
            title="Space & Nature"
            text="Sky gazing, stars, planets, nature and the curiosity to understand the universe."
            to="/space"
            className="space-card"
          />

        </div>

      </section>

      <section className="home-philosophy">

        <div className="philosophy-inner">

          <span className="eyebrow">
            A SIMPLE IDEA
          </span>

          <h2>
            Keep learning.
            <br />
            Keep building.
            <br />
            Keep enjoying life.
          </h2>

          <p>
            This website is not meant to make everything look
            bigger than it is. It is simply a place to document
            what I have learned, what I enjoy and where I am going.
          </p>

        </div>

      </section>

    </Page>
  );
}

/* =========================================================
   BIRTHDAY
========================================================= */

function getBirthdayTarget() {
  const now = new Date();

  let target = new Date(
    now.getFullYear(),
    6,
    10,
    0,
    0,
    0
  );

  if (target <= now) {
    target = new Date(
      now.getFullYear() + 1,
      6,
      10,
      0,
      0,
      0
    );
  }

  return target;
}

function BirthdayCountdown() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [showCelebration, setShowCelebration] =
    useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const target = getBirthdayTarget();

      const difference = target.getTime() - now.getTime();

      const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
      );

      const hours =
        Math.floor(
          difference / (1000 * 60 * 60)
        ) % 24;

      const minutes =
        Math.floor(
          difference / (1000 * 60)
        ) % 60;

      const seconds =
        Math.floor(
          difference / 1000
        ) % 60;

      setTime({
        days,
        hours,
        minutes,
        seconds,
      });
    };

    update();

    const timer = setInterval(
      update,
      1000
    );

    return () => clearInterval(timer);
  }, []);

  const celebrate = () => {
    setShowCelebration(true);

    setTimeout(() => {
      setShowCelebration(false);
    }, 5000);
  };

  return (
    <>
      <section className="birthday-section">

        <div
          className="birthday-card"
          onClick={celebrate}
        >

          <div className="birthday-stars">
            ✦ ✧ ✦ ✧ ✦
          </div>

          <span className="eyebrow">
            JULY 10 • BIRTHDAY
          </span>

          <h2>
            My next birthday is
            <br />
            getting closer.
          </h2>

          <div className="birthday-count">

            <div>
              <strong>{time.days}</strong>
              <span>DAYS</span>
            </div>

            <b>:</b>

            <div>
              <strong>
                {String(time.hours).padStart(2, "0")}
              </strong>
              <span>HOURS</span>
            </div>

            <b>:</b>

            <div>
              <strong>
                {String(time.minutes).padStart(2, "0")}
              </strong>
              <span>MINUTES</span>
            </div>

            <b>:</b>

            <div>
              <strong>
                {String(time.seconds).padStart(2, "0")}
              </strong>
              <span>SECONDS</span>
            </div>

          </div>

          <button
            className="birthday-button"
            onClick={(event) => {
              event.stopPropagation();
              celebrate();
            }}
          >
            🎉 Open Birthday Splash
          </button>

        </div>

      </section>

      {showCelebration && (
        <BirthdaySplash
          close={() => setShowCelebration(false)}
        />
      )}
    </>
  );
}

/* =========================================================
   BIRTHDAY SPLASH
========================================================= */

function BirthdaySplash({ close }) {
  const pieces = useMemo(
    () =>
      Array.from(
        { length: 90 },
        (_, index) => ({
          id: index,
          left: Math.random() * 100,
          delay: Math.random() * 1.5,
          rotate: Math.random() * 360,
        })),
    []
  );

  return (
    <div
      className="birthday-modal"
      onClick={close}
    >

      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            transform: `rotate(${piece.rotate}deg)`,
          }}
        />
      ))}

      <div
        className="birthday-modal-content"
        onClick={(event) =>
          event.stopPropagation()
        }
      >

        <div className="birthday-emoji">
          🎂
        </div>

        <span className="eyebrow">
          JULY 10
        </span>

        <h2>
          Birthday mode activated!
        </h2>

        <p>
          Another year, another chapter.
          More things to learn, more places
          to explore and more memories to create.
        </p>

        <button
          className="primary-button"
          onClick={close}
        >
          Continue Exploring
        </button>

      </div>

    </div>
  );
}

/* =========================================================
   ABOUT
========================================================= */

function About() {
  useSEO(
    "About Gokul Thiruvenkatasamy",
    "Learn about Gokul Thiruvenkatasamy, his interests, values, technology journey, sports, chess, music and personal interests."
  );

  return (
    <Page className="about-page">

      <PageHero
        eyebrow="ABOUT"
        title="A little more about me."
        subtitle="Not a resume. Not a biography. Just a genuine look at the person behind the website."
        image="https://ik.imagekit.io/fybcdgl5m/Cric/wedFun.jpg?updatedAt=1790684021118"
        theme="about-theme"
        imageClassName="aboutHeroImage"
      />

      <section className="content-section">

        <div className="about-introduction">

          <div>
            <span className="eyebrow">
              WHO I AM
            </span>

            <h2>
              Curious about technology.
              <br />
              Competitive about games.
              <br />
              Calm about life.
            </h2>
          </div>

          <div>
            <p>
              I enjoy learning technology by actually building
              things. I like understanding how applications work,
              finding problems and improving them.
            </p>

            <p>
              Outside technology, sports and chess give me a
              completely different kind of challenge. Music,
              cinema, web series and nature give me the balance.
            </p>

            <p>
              Family and a small circle of close friends are
              important parts of my life.
            </p>
          </div>

        </div>

        <div className="values-grid">

          <AnimatedCard
            icon="🧠"
            title="Curiosity"
            text="I prefer understanding how something works instead of simply memorising it."
          />

          <AnimatedCard
            icon="⚙️"
            title="Practical Thinking"
            text="I like solving real problems and improving things step by step."
          />

          <AnimatedCard
            icon="❤️"
            title="People Matter"
            text="Technology and achievements are important, but relationships give them meaning."
          />

          <AnimatedCard
            icon="🌱"
            title="Continuous Growth"
            text="There is always another skill, another project and another concept to learn."
          />

        </div>

      </section>

    </Page>
  );
}

/* =========================================================
   EDUCATION
========================================================= */

function Education() {
  useSEO(
    "Education | Gokul Thiruvenkatasamy",
    "Education journey of Gokul Thiruvenkatasamy including KSR School, Jansons Institute of Technology and Diploma in Cooperative Management."
  );

  return (
    <Page className="education-page">

      <PageHero
        eyebrow="EDUCATION"
        title="Learning is a journey."
        subtitle="A chapter about school, college, technical learning and the different directions education has taken me."
        image="https://ik.imagekit.io/fybcdgl5m/Cric/convocation.jpeg"
        theme="education-theme"
        imageClassName="educationHeroImage"
      />

      <section className="education-stage">

        <div className="education-book">

          <div className="book-title">
            <span>MY EDUCATION</span>

            <h2>
              Learn.
              <br />
              Question.
              <br />
              Grow.
            </h2>

            <p>
              Education is more than certificates.
              It is the foundation for how we think.
            </p>
          </div>

          <div className="education-timeline">

            <EducationItem
              number="01"
              title="KSR School"
              subtitle="School Education"
              text="My school years formed the basic academic foundation and introduced me to learning, discipline and the importance of consistent effort."
            />

            <EducationItem
              number="02"
              title="Jansons Institute of Technology"
              subtitle="College"
              text="College was another important phase where academic learning, technical exposure and personal independence came together."
            />

            <EducationItem
              number="03"
              title="Diploma in Cooperative Management"
              subtitle="Diploma"
              text="This chapter gave me exposure to cooperative systems, administration and structured preparation."
            />

          </div>

        </div>

      </section>

      <section className="content-section education-extra">

        <SectionHeader
          eyebrow="BEYOND CLASSROOMS"
          title="How I learn today"
          text="My current learning is mostly project-driven."
        />

        <div className="learning-grid">

          <AnimatedCard
            icon="⚛️"
            title="React"
            text="Building responsive interfaces, reusable components and route-based applications."
          />

          <AnimatedCard
            icon="🟢"
            title="Node.js"
            text="Backend APIs, Express, databases and practical application development."
          />

          <AnimatedCard
            icon="🗄️"
            title="Databases"
            text="Working with MySQL and understanding how application data moves through a system."
          />

          <AnimatedCard
            icon="📊"
            title="Data"
            text="Interested in statistics, analytics and finding useful patterns inside information."
          />

        </div>

      </section>

    </Page>
  );
}

function EducationItem({
  number,
  title,
  subtitle,
  text,
}) {
  return (
    <div className="education-item">

      <div className="education-number">
        {number}
      </div>

      <div>
        <span>{subtitle}</span>

        <h3>{title}</h3>

        <p>{text}</p>
      </div>

    </div>
  );
}

/* =========================================================
   PROFESSION
========================================================= */

function Profession() {
  useSEO(
    "Profession | Gokul Thiruvenkatasamy",
    "Professional journey of Gokul Thiruvenkatasamy covering web development, application support, testing, analytics and product improvement."
  );

  return (
    <Page className="profession-page">

      <PageHero
        eyebrow="PROFESSION"
        title="Build useful things."
        subtitle="A practical approach to technology: understand the problem, build the solution, test it and keep improving."
        image="https://ik.imagekit.io/fybcdgl5m/Cric/IMG_3893.JPG?updatedAt=1790683353981"
        theme="profession-theme"
      />

      <section className="content-section">

        <div className="profession-intro">

          <div>
            <span className="eyebrow">
              MY APPROACH
            </span>

            <h2>
              Technology should solve
              <br />
              actual problems.
            </h2>
          </div>

          <p>
            My professional interests are around web applications,
            application support, testing, technical troubleshooting,
            analytics and product improvement.
          </p>

        </div>

        <div className="profession-grid">

          <AnimatedCard
            icon="💻"
            title="Web Development"
            text="React, JavaScript, Node.js, Express, REST APIs and database-driven applications."
            className="professional-feature"
          />

          <AnimatedCard
            icon="🧪"
            title="Testing"
            text="Manual testing, identifying application issues, reproducing problems and checking fixes."
            className="professional-feature"
          />

          <AnimatedCard
            icon="🛠️"
            title="Technical Support"
            text="Understanding user problems, investigating application behaviour and helping improve reliability."
            className="professional-feature"
          />

          <AnimatedCard
            icon="📊"
            title="Analytics"
            text="Using application data and analytics to understand usage and identify possible improvements."
            className="professional-feature"
          />

          <AnimatedCard
            icon="🚀"
            title="Product Improvement"
            text="Looking for small changes that can make applications simpler, clearer or more useful."
            className="professional-feature"
          />

          <AnimatedCard
            icon="🔗"
            title="Full Stack Direction"
            text="Currently focused on strengthening frontend and backend skills so I can work across the complete application."
            className="professional-feature"
          />

        </div>

      </section>

      <section className="career-strip">

        <div>

          <span className="eyebrow">
            CAREER MINDSET
          </span>

          <h2>
            No unnecessary exaggeration.
          </h2>

          <p>
            Learn the technology. Build the project.
            Understand the mistake. Fix it. Repeat.
          </p>

        </div>

      </section>

    </Page>
  );
}

/* =========================================================
   SPORTS
========================================================= */

function Sports() {
  useSEO(
    "Sports | Gokul Thiruvenkatasamy",
    "Sports interests of Gokul Thiruvenkatasamy including cricket, volleyball and badminton."
  );

  return (
    <Page className="sports-page">

      <PageHero
        eyebrow="SPORTS"
        title="The pitch is a different classroom."
        subtitle="Cricket, volleyball and badminton — competition, movement, teamwork and the enjoyment of playing."
        image="https://ik.imagekit.io/fybcdgl5m/Cric/IMG_20190116_092953_Bokeh.jpg?updatedAt=1790673025165"
        theme="sports-theme"
        className="sportsHeroImage"
      />

      <section className="sports-ground">

        <div className="stadium-lights">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="pitch">

          <div className="pitch-stumps">
            <i />
            <i />
            <i />
          </div>

          <div className="pitch-line" />

        </div>

        <div className="sports-content">

          <span className="eyebrow">
            CRICKET
          </span>

          <h2>
            Patience.
            <br />
            Timing.
            <br />
            Pressure.
          </h2>

          <p>
            Cricket is one of the sports I connect with most.
            I enjoy the strategy behind the game as much as
            the actual playing.
          </p>

        </div>

      </section>

      <section className="content-section">

        <div className="sports-grid">

          <div className="sports-player-card">

            <SafeImage
              src="https://ik.imagekit.io/fybcdgl5m/Cric/Yellove.jpeg"
              alt="Cricket inspiration"
              className="sports-player-image"
            />

            <div className="sports-player-overlay">
              <span>CRICKET INSPIRATION</span>
              <h3>MS Dhoni</h3>
              <p>
                Calm decision-making, game awareness and
                staying composed under pressure.
              </p>
            </div>

          </div>

          <Link
            to="/sports/ronaldo"
            className="sports-player-card football-card"
          >

            <SafeImage
              src="/images/ronaldo.jpg"
              alt="Football inspiration"
              className="sports-player-image"
            />

            <div className="sports-player-overlay">
              <span>SPORTING INSPIRATION</span>
              <h3>Cristiano Ronaldo</h3>
              <p>
                Discipline, consistency and the willingness
                to keep improving.
              </p>
            </div>

          </Link>

        </div>

        <div className="sport-mini-grid">

          <AnimatedCard
            icon="🏏"
            title="Cricket"
            text="Bat, ball, field, strategy and the atmosphere of the ground."
            to="/sports/cricket"
          />

          <AnimatedCard
            icon="🏐"
            title="Volleyball"
            text="Fast reactions, teamwork and attacking play."
          />

          <AnimatedCard
            icon="🏸"
            title="Badminton"
            text="Speed, movement, anticipation and quick rallies."
          />

        </div>

      </section>

    </Page>
  );
}
const featuredCricketPhotos = [
  {
    src: "https://ik.imagekit.io/fybcdgl5m/Cric/tvtTrophy.jpeg?updatedAt=1790838299465",
    alt: "TVT Cricket Trophy",
    caption: "A moment worth celebrating",
    className: "tvtTrophy",
  },
  {
    src: "https://ik.imagekit.io/fybcdgl5m/Cric/cricketPrize.jpeg",
    alt: "Cricket Prize",
    caption: "A fiery 5-fer spell",
    className: "cricketPrize",
  },
];
function CricketGallery() {
  const cricketPhotos = [
    {
      src: "https://ik.imagekit.io/fybcdgl5m/Cric/cup3.jpeg",
      alt: "Cricket trophy",
      caption: "Play to Win",
    },
    {
      src: "https://ik.imagekit.io/fybcdgl5m/Cric/cup1.jpeg",
      alt: "Cricket cup",
      caption: "The Winner takes it all",
    },
    {
      src: "https://ik.imagekit.io/fybcdgl5m/Cric/POTS.jpeg",
      alt: "Cricket inspiration",
      caption: "Cricket inspiration",
    },
    {
      src: "https://ik.imagekit.io/fybcdgl5m/Cric/IMG_20190116_092953_Bokeh.jpg?updatedAt=1790673025165",
      alt: "A cricket ground",
      caption: "The harder the battle, the sweeter the victory.",
    },
    {
      src: "https://ik.imagekit.io/fybcdgl5m/Cric/POM.jpeg",
      alt: "Player of the match",
      caption: "Player of the match",
    },
    {
      src: "https://ik.imagekit.io/fybcdgl5m/Cric/Chepauk.jpeg",
      alt: "Player of the match",
      caption: "Yellove",
    },
  ];

  useSEO(
    "Cricket | Gokul Thiruvenkatasamy",
    "Cricket photos and memories from Gokul Thiruvenkatasamy."
  );

  return (
    <Page className="sports-page">
      <PageHero
        eyebrow="CRICKET"
        title="Moments from the game."
        subtitle="Trophies, memories and the atmosphere that make cricket special."
        theme="cricket-gallery-theme"
      />

      <section className="content-section cricket-gallery-section">

        {/* FEATURED IMAGES */}
        <div className="featured-cricket-gallery">
          {featuredCricketPhotos.map((photo) => (
            <figure className={photo.className} key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

        {/* NORMAL CRICKET GALLERY */}
        <div className="cricket-gallery">
          {cricketPhotos.map((photo) => (
            <figure className="cricket-photo" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

      </section>
    </Page>
  );
}

function RonaldoVideo() {
  useSEO(
    "Cristiano Ronaldo | Gokul Thiruvenkatasamy",
    "Watch a Cristiano Ronaldo highlight video."
  );

  return (
    <Page className="sports-page">
      <PageHero
        eyebrow="FOOTBALL INSPIRATION"
        title="Cristiano Ronaldo."
        subtitle="Discipline, consistency and the willingness to keep improving."
        theme="ronaldo-video-theme"
      />

      <section className="content-section ronaldo-video-section">
        <video controls playsInline preload="metadata">
          <source
            src="https://ik.imagekit.io/fybcdgl5m/Cric/suiii.mp4"
            type="video/mp4"
          />
          Your browser does not support HTML video.
        </video>
      </section>
    </Page>
  );
}

/* =========================================================
   GAMES / CHESS
========================================================= */

function Games() {
  useSEO(
    "Chess & Games | Gokul Thiruvenkatasamy",
    "Chess and games interests of Gokul Thiruvenkatasamy, including learning chess and inspiration from Mikhail Tal and Magnus Carlsen."
  );

  return (
    <Page className="games-page">

      <PageHero
        eyebrow="CHESS & GAMES"
        title="Think before you move."
        subtitle="Chess is where patience, calculation, imagination and mistakes all meet on the same board."
        image="https://i.ytimg.com/vi/dSmnV17GdQ0/hqdefault.jpg"
        theme="chess-theme"
      />

      <section className="chess-room">

        <div className="chess-board-background">

          {Array.from(
            { length: 64 },
            (_, index) => (
              <div
                key={index}
                className={
                  (Math.floor(index / 8) +
                    index) %
                    2 ===
                    0
                    ? "light-square"
                    : "dark-square"
                }
              />
            )
          )}

        </div>

        <div className="chess-room-content">

          <span className="eyebrow">
            MY CHESS JOURNEY
          </span>

          <h2>
            Still learning.
            <br />
            Still blundering.
            <br />
            Still enjoying it.
          </h2>

          <div className="rating-box">

            <div>
              <strong>~1018</strong>
              <span>Chess.com</span>
            </div>

            <div>
              <strong>~1500</strong>
              <span>Lichess</span>
            </div>

          </div>

        </div>

      </section>

      <section className="content-section">

        <SectionHeader
          eyebrow="CHESS INSPIRATIONS"
          title="Two very different styles."
          text="I enjoy learning from players who approach positions differently."
        />

        <div className="chess-player-grid">

          <div className="chess-player">

            <SafeImage
              src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Mikhail_Tal_1982.jpg/250px-Mikhail_Tal_1982.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"
              alt="Mikhail Tal"
              className="chess-player-image"
            />

            <div>
              <span>IMAGINATION</span>
              <h3>Mikhail Tal</h3>
              <p>
                Known for creative attacking ideas and
                positions where imagination matters.
              </p>
            </div>

          </div>

          <div className="chess-player">

            <SafeImage
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxvo2qi_06R971Yeh8Q9pCLfuLkoCujjlPjPsSJ0GiUqbv94UQYmIys9I&s=10"
              alt="Magnus Carlsen"
              className="chess-player-image"
            />

            <div>
              <span>PRACTICAL PLAY</span>
              <h3>Magnus Carlsen</h3>
              <p>
                A fascinating example of practical decision-making,
                calculation and persistence.
              </p>
            </div>

          </div>

        </div>

        <div className="games-extra">

          <AnimatedCard
            icon="♟️"
            title="Chess"
            text="My main strategy game and an area I am actively trying to improve."
          />

          <AnimatedCard
            icon="⭕"
            title="Carrom"
            text="A relaxed game that becomes surprisingly competitive once the match starts."
          />

          <AnimatedCard
            icon="🎮"
            title="Casual Games"
            text="Sometimes games are simply about switching off and enjoying the moment."
          />

        </div>

      </section>

    </Page>
  );
}

/* =========================================================
   ENTERTAINMENT
========================================================= */

function Entertainment() {
  useSEO(
    "Entertainment | Gokul Thiruvenkatasamy",
    "Explore the types of films, web series and music enjoyed by Gokul Thiruvenkatasamy."
  );

  return (
    <Page className="entertainment-page">

      <PageHero
        eyebrow="ENTERTAINMENT"
        title="Stories stay with us."
        subtitle="I enjoy entertainment that has strong characters, meaningful journeys, memorable music, humour, tension or ideas worth thinking about."
        image="https://ik.imagekit.io/fybcdgl5m/Cric/books.jpeg"
        theme="entertainment-theme"
      />

      <section className="content-section">

        <div className="entertainment-grid">

          <EntertainmentCard
            icon="🎬"
            title="Films"
            description="I enjoy films with strong characters, personal struggles, ambition, friendship, family, psychological depth, inspiring journeys and stories that make me think after they finish."
            tags={[
              "Character driven",
              "Motivational",
              "Psychological",
              "Science fiction",
              "Drama",
            ]}
          />

          <EntertainmentCard
            icon="📺"
            title="Web Series"
            description="I enjoy long-form storytelling where characters develop slowly, relationships become complicated and the story gives enough time for the details to matter."
            tags={[
              "Character development",
              "Crime",
              "Drama",
              "History",
              "Comedy",
            ]}
          />

          <EntertainmentCard
            icon="🎵"
            title="Music"
            description="Music is a big part of how I experience a scene, a journey or even an ordinary day. I listen to both Indian and international artists."
            tags={[
              "Tamil",
              "Indian",
              "Pop",
              "Melody",
              "English",
              "Film music",
            ]}
          />

        </div>

        <div className="music-cloud">

          <span>AR Rahman</span>
          <span>Yuvan</span>
          <span>Anirudh</span>
          <span>Ed Sheeran</span>
          <span>Michael Jackson</span>
          <span>Shakira</span>
          <span>Taylor Swift</span>
          <span>Camila Cabello</span>
          <span>Maroon 5</span>
          <span>Shreya Ghoshal</span>
          <span>Billie Eilish</span>
          <span>Justin Bieber</span>
          <span>Rihanna</span>
          <span>Eminem</span>

        </div>

      </section>

      <div className="entertainmentImages">
        <img
          src="https://ik.imagekit.io/fybcdgl5m/Cric/masterTheBlaster.jpeg"
          alt="Entertainment"
          className="gallery-img gta"
        />

        <img
          src="https://ik.imagekit.io/fybcdgl5m/Cric/WhatsApp%20Image%202026-12-02%20at%2010.43.48%20AM.jpeg"
          alt="Master"
          className="gallery-img masterImg"
        />

        <img
          src="https://ik.imagekit.io/fybcdgl5m/Cric/devil.jpeg"
          alt="Devil"
          className="gallery-img devilImg"
        />
      </div>
    </Page>
  );
}

function EntertainmentCard({
  icon,
  title,
  description,
  tags,
}) {
  return (
    <div className="entertainment-card">

      <div className="entertainment-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="entertainment-tags">
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

    </div>
  );
}

/* =========================================================
   SPACE
========================================================= */

function Space() {
  useSEO(
    "Space & Nature | Gokul Thiruvenkatasamy",
    "A visual space about sky gazing, nature, stars, planets and the universe."
  );

  return (
    <Page className="space-page">

      <section className="universe-hero">

        <div className="stars-layer" />


        {/* <div className="planet planet-one" /> */}
        <img src="https://ik.imagekit.io/fybcdgl5m/Cric/beach.jpeg" alt="Planet One" />
        <div className="planet planet-two" />

        <div className="universe-content">

          <span className="eyebrow">
            SPACE • NATURE • SKY
          </span>

          <h1>
            Look up.
          </h1>

          <p>
            Sometimes the easiest way to reset the mind
            is to step outside and look at the sky.
          </p>

        </div>

      </section>

      <section className="content-section">

        <div className="space-grid">

          <AnimatedCard
            icon="🌌"
            title="Sky Gazing"
            text="I enjoy simply looking at the night sky and thinking about the scale of the universe."
          />

          <AnimatedCard
            icon="🪐"
            title="Solar System"
            text="Planets, moons, stars and the physics behind them are endlessly fascinating."
          />

          <AnimatedCard
            icon="🌿"
            title="Nature"
            text="Nature provides a completely different kind of calm compared with screens and technology."
          />

        </div>

      </section>

    </Page>
  );
}

function Love() {
  useSEO(
    "Love | Gokul Thiruvenkatasamy",
    "Love, beautiful memories and special moments."
  );

  return (
    <Page className="sports-page">

      <LovePageHero
        eyebrow="LOVE"
        title="Where there is love there is life"
        subtitle="There is only one happiness in this life, to love and be loved."
        image="https://ik.imagekit.io/fybcdgl5m/Cric/flowerLove.jpeg?updatedAt=1796199316877"
        theme="sports-theme"
        className="LoveHeroImage"
      />

    </Page>
  );
}

function Memories() {
  useSEO(
    "Sports | Gokul Thiruvenkatasamy",
    "Sports interests of Gokul Thiruvenkatasamy including cricket, volleyball and badminton."
  );

  return (
    <Page className="sports-page">

      <PageHero
        eyebrow="Memories"
        title="Collect beautiful moments and let them tell the story of your life."
        subtitle="We didn't realize we were making memories, we just knew we were having fun"
        image="https://ik.imagekit.io/fybcdgl5m/Cric/collegeMemoies.jpeg"
        theme="Memories-theme"
        className="sportsHeroImage"
      />



      <section className="content-section">

        <div className="sports-grid">

          <div className="sports-player-card">

            <SafeImage
              src="https://ik.imagekit.io/fybcdgl5m/Cric/beachLove.jpeg?updatedAt=1796199316739"
              alt="Marina"
              className="sports-player-image"
            />

            <div className="sports-player-overlay">
              <span>Beach Love</span>
              <h3>Marina</h3>
              <p>
                Salt air drifts where blue meets gold,
                Rolling waves that never tire,
                Warm sand slips through fingers cold,
                Sun sinks low like ember fire.
              </p>
            </div>

          </div>

          <div className="sports-player-card">

            <SafeImage
              src="https://ik.imagekit.io/fybcdgl5m/Cric/leadingLine.jpeg?updatedAt=1796199316771"
              alt="Football inspiration"
              className="sideLeadingLine"
            />

            <div className="sports-player-overlay">
              <span>Hill Love</span>
              <h3>Yecaurd</h3>
              <p>
                Cool shadows gather in each hollow fold,
                While distant ridges catch the evening gold.
                No rush remains upon the steady ground—
                Just open sky and earth without a sound.
              </p>
            </div>

          </div>

          <div className="sports-player-card">

            <SafeImage
              src="https://ik.imagekit.io/fybcdgl5m/Cric/munnar.jpeg?updatedAt=1796199315642"
              alt="Munnar"
              className="sports-player-image"
            />

            <div className="sports-player-overlay">
              <span>Hill Love</span>
              <h3>Munnar</h3>
              <p>
                Salt air drifts where blue meets gold,
                Rolling waves that never tire,
                Warm sand slips through fingers cold,
                Sun sinks low like ember fire.
              </p>
            </div>

          </div>
          <div className="sports-player-card">

            <SafeImage
              src="https://ik.imagekit.io/fybcdgl5m/Cric/closeShotVarkala.jpeg?updatedAt=1796199316706"
              alt="Marina"
              className="sports-player-image"
            />

            <div className="sports-player-overlay">
              <span>Beach Love</span>
              <h3>Marina</h3>
              <p>
                Salt air drifts where blue meets gold,
                Rolling waves that never tire,
                Warm sand slips through fingers cold,
                Sun sinks low like ember fire.
              </p>
            </div>

          </div>


        </div>



      </section>

    </Page>
  );
}

/* =========================================================
   LIFE PAGE
========================================================= */

function Life() {
  useSEO(
    "Life & Interests | Gokul Thiruvenkatasamy",
    "Sports, chess, entertainment, music, nature and other interests of Gokul Thiruvenkatasamy."
  );

  return (
    <Page className="life-page">

      <PageHero
        eyebrow="LIFE"
        title="Outside the laptop."
        subtitle="The things that make the day interesting when I am not working with code."
        image="https://ik.imagekit.io/fybcdgl5m/Cric/icecream.jpg?updatedAt=1790684018440"
        theme="life-theme"
        imageClassName="LifeHeroImage"
      />

      <section className="content-section">

        <div className="life-mosaic">

          <Link to="/sports" className="life-tile tile-sports">
            <span>🏏</span>
            <h3>Sports</h3>
            <p>Cricket • Volleyball • Badminton</p>
          </Link>

          <Link to="/games" className="life-tile tile-chess">
            <span>♟</span>
            <h3>Games</h3>
            <p>Chess • Carrom • Strategy</p>
          </Link>

          <Link
            to="/entertainment"
            className="life-tile tile-entertainment"
          >
            <span>🎧</span>
            <h3>Entertainment</h3>
            <p>Films • Series • Music</p>
          </Link>

          <Link to="/space" className="life-tile tile-space">
            <span>🌌</span>
            <h3>Sky & Nature</h3>
            <p>Stars • Planets • Nature</p>
          </Link>
          <Link to="/Love" className="life-tile tile-Love">
            <span>💕</span>
            <h3>Love</h3>
            <p>Stars • Planets • Nature</p>
          </Link>
          <Link to="/Memories" className="life-tile tile-Memories">
            <span className='iconTitle'> ↺ 🔙</span>
            <h3></h3>
            <p>Stars • Planets • Nature</p>
          </Link>

        </div>

      </section>

    </Page>
  );
}

/* =========================================================
   BLOG DATA ᶠᶸᶜᵏᵧₒᵤ!
========================================================= */

const blogs = [
  {
    slug: "who-is-gokul-thiruvenkatasamy",
    category: "PERSONAL",
    title: "Who Is Gokul Thiruvenkatasamy?",
    description:
      "An introduction to Gokul Thiruvenkatasamy, his technology journey, interests and the ideas behind this personal website.",
    content: [
      "Gokul Thiruvenkatasamy is a web developer from Tamil Nadu with an interest in technology, sports, chess, entertainment, music and nature.",
      "His technology interests are mainly around building practical web applications using JavaScript, React, Node.js and databases.",
      "Outside professional work, sports and chess provide a completely different kind of challenge. Cricket, volleyball and badminton bring movement and competition, while chess provides a slower environment for calculation and strategy.",
      "This website is designed as a personal digital space rather than a traditional resume. It brings together education, professional interests, hobbies and personal interests in one place.",
    ],
  },

  {
    slug: "gokul-web-development-journey",
    category: "CAREER",
    title: "Gokul Thiruvenkatasamy's Web Development Journey",
    description:
      "A practical look at Gokul's journey into web development, application support, testing and modern JavaScript development.",
    content: [
      "My approach to learning web development has always been practical. Instead of trying to understand every technology at once, I prefer building something and learning the concepts required to solve the problem.",
      "React is an important part of my current frontend learning because component-based development makes it easier to organise larger interfaces.",
      "On the backend, Node.js and Express help me understand APIs, server-side logic and how frontend applications communicate with databases.",
      "My professional experience has also exposed me to application support, testing, analytics and product improvement. These areas have helped me understand that writing code is only one part of creating a useful application.",
    ],
  },

  {
    slug: "learning-chess-gokul-thiruvenkatasamy",
    category: "CHESS",
    title: "Learning Chess: My Journey",
    description:
      "Gokul Thiruvenkatasamy's approach to learning chess, improving calculation and understanding mistakes.",
    content: [
      "Chess is one of the hobbies where improvement is easy to see but difficult to achieve consistently.",
      "My current chess journey is focused on learning rather than chasing a particular rating. I am interested in understanding tactics, calculation, positional ideas and especially why a particular move works.",
      "Mikhail Tal is fascinating because of the imagination and attacking possibilities associated with his games. Magnus Carlsen is interesting for a different reason: practical decision-making and the ability to keep creating problems for an opponent.",
      "The biggest lesson from chess is simple: a mistake does not end the game. You still have to play the next position.",
    ],
  },

  {
    slug: "why-i-like-sports",
    category: "SPORTS",
    title: "Why I Enjoy Sports",
    description:
      "Cricket, volleyball and badminton are some of the sports that Gokul Thiruvenkatasamy enjoys.",
    content: [
      "Sports provide a completely different experience from working with technology.",
      "Cricket teaches patience and decision-making. Volleyball is faster and more dependent on coordination with other players. Badminton requires movement, anticipation and quick reactions.",
      "I also enjoy observing how elite athletes approach pressure and preparation. The most interesting part is not simply the result but the habits behind consistent performance.",
      "For me, sports are ultimately about enjoying the game, staying active and having something completely different from the normal technology routine.",
    ],
  },

  {
    slug: "music-films-and-web-series",
    category: "ENTERTAINMENT",
    title: "The Kind of Entertainment I Enjoy",
    description:
      "A look at the types of films, web series and music enjoyed by Gokul Thiruvenkatasamy.",
    content: [
      "I enjoy entertainment that gives me something to remember after it ends.",
      "For films, I generally enjoy strong characters, personal journeys, psychological themes, ambition, friendship, family and stories that explore unusual ideas.",
      "For web series, character development is particularly important. A long story becomes interesting when the characters change naturally and their decisions have consequences.",
      "Music is different because it can change the feeling of an ordinary moment instantly. I listen to a mixture of Tamil, Indian and international music depending on the mood.",
    ],
  },
];

/* =========================================================
   BLOGS
========================================================= */

function Blogs() {
  useSEO(
    "Blogs | Gokul Thiruvenkatasamy",
    "Personal blogs by Gokul Thiruvenkatasamy covering web development, chess, sports, entertainment and personal interests."
  );

  return (
    <Page className="blogs-page">

      <PageHero
        eyebrow="BLOGS"
        title="Thoughts, projects & lessons."
        subtitle="Original articles about technology, learning, chess, sports and the things I find interesting."
        theme="blogs-theme"
      />

      <section className="content-section">

        <div className="blog-grid">

          {blogs.map((blog) => (
            <article
              key={blog.slug}
              className="blog-card"
            >

              <span className="blog-category">
                {blog.category}
              </span>

              <h2>{blog.title}</h2>

              <p>{blog.description}</p>

              <Link
                to={`/blogs/${blog.slug}`}
                className="blog-link"
              >
                Read Article →
              </Link>

            </article>
          ))}

        </div>

      </section>

    </Page>
  );
}

/* =========================================================
   BLOG DETAIL
========================================================= */

function BlogPost() {
  const { slug } = useParams();

  const blog = blogs.find(
    (item) => item.slug === slug
  );

  if (!blog) {
    return <NotFound />;
  }

  useSEO(
    `${blog.title} | Gokul Thiruvenkatasamy`,
    blog.description
  );

  return (
    <Page className="blog-detail-page">

      <section className="blog-detail-hero">

        <span className="blog-category">
          {blog.category}
        </span>

        <h1>{blog.title}</h1>

        <p>{blog.description}</p>

      </section>

      <article className="blog-article">

        {blog.content.map(
          (paragraph, index) => (
            <p key={index}>
              {paragraph}
            </p>
          )
        )}

        <div className="article-end">

          <span>
            Written by Gokul Thiruvenkatasamy
          </span>

          <Link
            to="/blogs"
            className="secondary-button"
          >
            ← All Blogs
          </Link>

        </div>

      </article>

    </Page>
  );
}

/* =========================================================
   CONTACT
========================================================= */


function Contact() {
  useSEO(
    "Contact | Gokul Thiruvenkatasamy",
    "Contact and social links for Gokul Thiruvenkatasamy."
  );

  // API URL: Localhost during development, Render in production
  const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

  // FORM STATES
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // HANDLE FORM SUBMISSION
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    setStatus({
      type: "",
      message: ""
    });

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send your message."
        );
      }

      // SUCCESS MESSAGE
      setStatus({
        type: "success",
        message: "Your message has been sent successfully!"
      });

      // RESET FORM
      setFormData({
        name: "",
        email: "",
        contact: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message:
          error.message || "Something went wrong. Please try again."
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <Page className="contact-page">

      <PageHero
        eyebrow="CONTACT"
        title="Let's connect."
        subtitle="Have something to discuss? Send me a message."
        theme="contact-theme"
      />

      <section className="content-section">

        {/* SOCIAL CONTACT CARDS */}
        <div className="contact-grid">

          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="contact-card"
          >
            <span>✉️</span>
            <h3>Email</h3>
            <p>YOUR_EMAIL@gmail.com</p>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span>💼</span>
            <h3>LinkedIn</h3>
            <p>Your LinkedIn profile</p>
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span>💻</span>
            <h3>GitHub</h3>
            <p>Your GitHub profile</p>
          </a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span>📸</span>
            <h3>Instagram</h3>
            <p>Your Instagram profile</p>
          </a>

        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-container">

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            {/* NAME */}
            <div className="form-group">
              <label htmlFor="name">Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="email">Email</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
              />
            </div>

            {/* CONTACT NUMBER */}
            <div className="form-group">
              <label htmlFor="contact">
                Contact Number
              </label>

              <input
                type="tel"
                id="contact"
                name="contact"
                placeholder="Enter your contact number"
                value={formData.contact}
                onChange={handleChange}
                maxLength={30}
                required
              />
            </div>

            {/* SUBJECT */}
            <div className="form-group">
              <label htmlFor="subject">Subject</label>

              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                maxLength={150}
                required
              />
            </div>

            {/* MESSAGE */}
            <div className="form-group">
              <label htmlFor="message">Message</label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                maxLength={3000}
                required
              />
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {/* SUCCESS / ERROR MESSAGE */}
            {status.message && (
              <p
                className={`form-status ${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            )}

          </form>

        </div>

      </section>

    </Page>
  );
}




/* =========================================================
   NOT FOUND
========================================================= */

function NotFound() {
  return (
    <Page className="not-found">

      <div>

        <span className="eyebrow">
          404
        </span>

        <h1>
          This page wandered
          <br />
          into another universe.
        </h1>

        <p>
          The page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="primary-button"
        >
          Return Home
        </Link>

      </div>

    </Page>
  );
}

/* =========================================================
   FOOTER
========================================================= */

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-inner">

        <div>
          <strong>
            GOKUL THIRUVENKATASAMY
          </strong>

          <p>
            Code • Sport • Chess • Music • Nature • Life
          </p>
        </div>

        <div className="footer-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/about">
            About
          </Link>

          <Link to="/education">
            Education
          </Link>

          <Link to="/profession">
            Profession
          </Link>

          <Link to="/blogs">
            Blogs
          </Link>
          <Link to="/blogs">
            Contact
          </Link>

        </div>


      </div>

      <SocialLinks />


      <div className="footer-bottom">
        © {new Date().getFullYear()} Gokul Thiruvenkatasamy
      </div>

    </footer>
  );
}

/* =========================================================
   APP
========================================================= */

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/education"
          element={<Education />}
        />

        <Route
          path="/profession"
          element={<Profession />}
        />

        <Route
          path="/sports"
          element={<Sports />}
        />

        <Route
          path="/sports/cricket"
          element={<CricketGallery />}
        />

        <Route
          path="/sports/ronaldo"
          element={<RonaldoVideo />}
        />

        <Route
          path="/games"
          element={<Games />}
        />

        <Route
          path="/life"
          element={<Life />}
        />

        <Route
          path="/entertainment"
          element={<Entertainment />}
        />

        <Route
          path="/space"
          element={<Space />}
        />
        <Route
          path="/love"
          element={<Love />}
        />
        <Route
          path="/Memories"
          element={<Memories />}
        />

        <Route
          path="/blogs"
          element={<Blogs />}
        />

        <Route
          path="/blogs/:slug"
          element={<BlogPost />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Footer />
    </>
  );
}