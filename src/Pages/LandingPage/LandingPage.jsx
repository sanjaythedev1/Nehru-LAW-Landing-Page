import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Ratio } from "react-bootstrap";

import './LandingPage.css'
import Header from '../../components/Header';
import img3 from '../../assets/Images/img3.webp'
import img4 from '../../assets/Images/img4.webp'
import img5 from '../../assets/Images/img5.webp'
import img7 from '../../assets/Images/img7.webp'
import im7 from '../../assets/Images/20261.webp'
import im8 from '../../assets/Images/20262.webp'
import im9 from '../../assets/Images/20265.webp'
import im10 from '../../assets/Images/20264.jpg'
import im13 from '../../assets/Images/20266.webp'
import onam from '../../assets/Images/20263.webp'

const LandingPage = () => {
    useEffect(() => {
        const scriptId = 'meritto-widget-script';
        if (!document.getElementById(scriptId)) {
            const script = document.createElement('script');
            script.id = scriptId;
            script.type = 'text/javascript';
            script.async = true;
            script.src = 'https://widgets.in8.nopaperforms.com/emwgts.js';
            document.body.appendChild(script);
        }
    }, []);

    // Nia chatboat
    // useEffect(() => {
    //     const scriptId = "npf-chatbot-script";

    //     if (!document.getElementById(scriptId)) {
    //         const script = document.createElement("script");
    //         script.id = scriptId;
    //         script.type = "text/javascript";
    //         script.async = true;
    //         script.src =
    //             "https://chatbot.in8.nopaperforms.com/en-gb/backend/bots/niaachtbtscpt.js/dad622c9f8ca4b2bb61b7b8eea37c27d/0fca52625bf54614b68c6a2512473068";

    //         document.body.appendChild(script);
    //     }
    // }, []);

    // ========Program Data===========
    const programData = [
        {
            id: 1,
            title: "B. Com LL.B (Hons)",
            duration: "5 Years",
            img: img4,
            alt: "B.Com LL.B",
        },
        {
            id: 2,
            title: "BBA.LL.B (Hons)",
            duration: "5 Years",
            img: img5,
            alt: "BBA LL.B",
        },
        {
            id: 3,
            title: "LL.B (Unitary)",
            duration: "3 Years",
            img: img3,
            alt: "LL.B",
        },
        {
            id: 4,
            title: "LL.M Double specialisation",
            specialization: "(Criminal Law & Constitutional Law)",
            duration: "2 Years",
            img: img7,
            alt: "LL.M",
        },
    ];

    return (
        <>
            <Header />
            <div className="marquee-container">
                <div className="marquee-text">
                    📢 Admissions Open for the Academic Year 2027-28 — Book Your Seat Now 🎓
                </div>
            </div>
            {/* HERO SECTION */}
            <section className="hero-section">
                <div className="hero-overlay">
                    <Container>
                        <Row className="hero-row">
                            <Col xs={12} md={7} className="hero-text">
                                <h5 className="admission-tag">Admissions Open 2027-2028</h5>
                                <h1 className="hero-title">Developing Future Legal Professionals</h1>
                                <p className="hero-subtitle">From Classroom to Courtroom</p>
                                <p className="hero-description">
                                    Nehru Academy of Law (NAL), a premier law institute in Kerala,under the prestigious Nehru Group of Institutions (NGI), offers quality legal education rooted in excellence and integrity.
                                </p>
                            </Col>

                            <Col xs={12} sm={12} md={5} className="meritto-widget">
                                <div className="widget-box">
                                    <Card className="form-card admission-card">
                                        <h3 className="text-center mb-3 fw-bold text-success">Admission Open for 2027</h3>
                                        <div
                                            className="npf_wgts"
                                            data-height="400px"
                                            data-w="657c3686d5adc453e9a2d938225d5140"
                                            style={{ width: '100%', minWidth: 0 }}
                                        ></div>
                                    </Card>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </div>
            </section>

            {/* Nia chatbot container */}
            {/* <div class="npf_chatbots" data-w="0fca52625bf54614b68c6a2512473068" style={{ display: 'none' }}></div> */}

            {/* ===============Program Offered=========== */}
            <section className="content-section">
                <Container>
                    <h2 className="mb-4 text-center" style={{ color: "#4b110e", fontSize: '2.8rem' }}>
                        Programs Offered
                    </h2>
                    <Row className="g-4">
                        {programData.map(({ id, title, duration, img, alt, specialization }) => (
                            <Col key={id} xs={12} sm={6} md={3}>
                                <Card className="h-100 shadow-sm border-0">
                                    <Card.Img
                                        variant="top"
                                        src={img}
                                        alt={alt}
                                        style={{ height: "180px", objectFit: "cover" }}
                                    />
                                    <Card.Body className="d-flex flex-column text-center">
                                        <Card.Title style={{ color: "#000000", fontWeight: "700", fontSize: '1.2rem' }}>
                                            {title}  <small className=" d-block" style={{ fontSize: "0.8rem" }}>
                                                {specialization}
                                            </small>

                                        </Card.Title>
                                        <Card.Text className="mt-auto text-center ">{duration}</Card.Text>
                                        {/* <small>{programData.specialization}</small>  */}
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* ========Section 3======== */}
            <section className="about-nal-section">
                <Container className="about-nal-container">
                    <h2 className="text-warning text-center fw-bold" style={{ fontSize: '2.8rem' }}>About-US</h2>
                    <p className="fs-3">
                        <ul>
                            <li>Established in <strong> 2015,</strong> and backed by NGI’s rich academic legacy since <strong>1968,</strong>  NAL is committed to shaping <strong>future advocates, legal professionals, and leaders</strong>  through a <strong>student-centric, practice-oriented law curriculum.</strong>  With <strong>experienced faculty,</strong>  innovative teaching methods, and an <strong>extensive law syllabus,</strong>  the Academy prepares students for successful careers in <strong>advocacy, judiciary, corporate law, public service, and academia.</strong>  Located in the serene campus of <strong>Jawahar Gardens, Lakkidi,</strong>  NAL provides an ideal learning environment that integrates <strong>teaching, research, ethics, and social responsibility,</strong>  empowering students to use law as a tool for <strong>justice, leadership, and social transformation.</strong></li> <br />
                            <li> <strong> Nehru Academy of Law (NAL)</strong> offers <strong>four law programmes,including five-year integrated B.B.A., LL.B. (Hons), B.Com., LL.B. (Hons), three-year LL.B. (Unitary) and two year LL.M programme</strong>   with Double specialisation in Criminal law and Constitutional law, all structured in strict compliance with the <strong>Bar Council of India Rules of Legal Education and University of Calicut regulation.</strong></li> <br />
                            <li> The five-year integrated programmes comprise a strong foundation in <strong>business and management studies,</strong>  core <strong>law subjects,</strong> and a wide range of <strong> elective courses.</strong> Students can specialise through elective groups such as <strong>Constitutional Law, Business Law, Intellectual Property Law,</strong>  and other university-approved specialisations. On successful completion, students are awarded an <strong>Honours Degree with specialisation,</strong>  preparing them for careers in <strong> advocacy, judiciary, corporate law, and public service.</strong></li>
                        </ul>



                    </p>
                </Container>
            </section>

            {/* =======Section 4 ============== */}
            {/* <section className="programs-info-section">
        <Container className="programs-info-container">
          <div className="program-card">
            <p>
              <strong> Nehru Academy of Law (NAL)</strong> offers <strong>four law programmes,including five-year integrated B.B.A., LL.B. (Hons), B.Com., LL.B. (Hons), three-year LL.B. (Unitary) and two year LL.M programme</strong>   with Double specialisation Criminal law and Constitutional law, all structured in strict compliance with the <strong>Bar Council of India Rules of Legal Education and University of Calicut regulation.</strong>

            </p>
          </div>
          <div className="program-card">
            <p>
              The five-year integrated programmes comprise a strong foundation in <strong>business and management studies,</strong>  core <strong>law subjects,</strong> and a wide range of <strong> elective courses.</strong> Students can specialise through elective groups such as <strong>Constitutional Law, Business Law, Intellectual Property Law,</strong>  and other university-approved specialisations. On successful completion, students are awarded an <strong>Honours Degree with specialisation,</strong>  preparing them for careers in <strong> advocacy, judiciary, corporate law, and public service.</strong>
            </p>
          </div>
        </Container>
      </section> */}

            {/* PARALLAX SECTION */}
            <section className="parallax-section">
                <div className="parallax-overlay">
                    <Container>
                        <h2 className="text-warning fw-bold text-center why-choose-NAL">Why Choose Nehru Academy of Law?</h2>
                        <p className="  fs-3">
                            Backed by the prestigious Nehru Group of Institutions (NGI) with an academic legacy since 1968, Nehru Academy of Law offers BCI-approved, nationally recognized law programmes designed to build competent and ethical legal professionals. With an integrated, career-focused curriculum, experienced faculty, and strong emphasis on practical legal training through moot courts, internships, research, and court exposure, NAL prepares students for diverse careers in advocacy, judiciary, corporate law, and public service. The Academy awards and Honours Degree with specialisation, nurtures professional ethics and social responsibility, and provides an ideal learning atmosphere in its green, serene campus at Jawahar Gardens, Lakkidi, empowering students for leadership roles both within and beyond the legal profession.


                        </p>
                    </Container>
                    <div className="d-grid">
                        <Button
                            variant="warning"
                            size="lg"
                            className="px-5"
                            onClick={() =>
                                window.scrollTo({ top: 0, behavior: "smooth" })
                            }
                        >
                            <strong><small>Apply Now</small></strong>
                        </Button>

                    </div>

                </div>
            </section>

            {/* ==========Placement Section========= */}
            <section className="placement-parallax">

                <div className="placement-overlay">

                    <div className="placement-content">
                        <h2 className="text-warning fw-bold text-center training-placement-heading">Training & Placement</h2><br />
                        <Container>
                            <p className="text-light fs-3">
                                Nehru Corporate Placement and Industrial Relations (NCPIR) acts as the high-octane bridge between academic potential and corporate powerhouse status, forging symbiotic partnerships that transform students into industry-ready assets through sharp, long-term placement strategies. Our vision is crystallized in the 2025–26 placement milestones:  the Nehru Academy of Law (NAL) achieved a high-impact benchmark with <span className="fw-bold text-warning">65% placement rate</span> , commanding a <span className="fw-bold text-warning">5.0 LPA average CTC</span> . By instilling career clarity and elite technical mastery, NCPIR continues to Create employable talent, Collaborate across rigorous scientific disciplines, and Compensate for the gap between theory and practice—ensuring every NGI graduate isn’t just seeking a career, but commanding one.
                            </p>
                        </Container>
                    </div>
                </div>
            </section>



            {/* =====Campus Life=========== */}
            <section className="campus-life-section">
                <div className="container">
                    <h2 className="campus-life-title text-center mb-5">Life Beyond Academics</h2>

                    <div className="campus-grid">
                        <div className="grid-item large">
                            <img
                                src={im7}
                                alt="Campus Life 1"
                            />
                        </div>

                        <div className="grid-item">
                            <img
                                src={im8}
                                alt="Campus Life 2"
                            />
                        </div>

                        <div className="grid-item tall">
                            <img
                                src={im9}
                                alt="Campus Life 3"
                            />
                        </div>

                        <div className="grid-item">
                            <img
                                src={im10}
                                alt="Campus Life 4"
                            />
                        </div>

                        <div className="grid-item wide">
                            <img
                                src={onam}
                                alt="Campus Life 5"
                            />
                        </div>
                        <div className="grid-item wide">
                            <img
                                src={im13}
                                alt="Campus Life 5"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* === Youtube Section === */}
            <Container className="my-4">
                <Row className="g-4">
                    {/* Video 1 */}
                    <Col xs={12} md={4}>
                        <Ratio aspectRatio="16x9">
                            <iframe
                                src="https://www.youtube.com/embed/JLNFcZ5mOHE?si=5Sl0_4MczapgSreL"
                                title="YouTube video 1"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </Ratio>
                    </Col>

                    {/* Video 2 */}
                    <Col xs={12} md={4}>
                        <Ratio aspectRatio="16x9">
                            <iframe
                                src="https://www.youtube.com/embed/LgP_6CdwpRk?si=nlBig3R3pF6I4r1e"
                                title="YouTube video 2"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </Ratio>
                    </Col>

                    {/* Video 3 */}
                    <Col xs={12} md={4}>
                        <Ratio aspectRatio="16x9">
                            <iframe
                                src="https://www.youtube.com/embed/oAdBVeBdHR0?si=uWqCH8I-eh2VZIrK"
                                title="YouTube video 3"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </Ratio>
                    </Col>
                </Row>
            </Container>

            {/* ===== FIXED CTA BUTTONS ===== */}
            {/* <div className="fixed-cta">
                <a
                    href="https://wa.me/918592884777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-btn whatsapp"
                >
                    <i className="fa-brands fa-whatsapp"></i>

                </a>

                <a href="tel:+919605000005" className="cta-btn phone">
                    <i className="fa-solid fa-phone"></i>

                </a> */}

            {/* <a href="https://jawaharlalcolleges.com/"
          target="_blank"
          className="cta-btn for-More">
          <i class="fas fa-compass"></i>

        </a> */}
            {/* </div> */}

            {/* ===== FOOTER ===== */}
            <footer className="landing-footer">
                <Container>
                    <Row className="align-items-center gy-4">

                        {/* Left: Institute Info */}
                        <Col md={4} className="footer-brand text-md-start text-center">
                            <h4 className="footer-title">
                                NEHRU ACADEMY OF LAW<br />
                            </h4><small className="text-light">(Approved by BCI & Affiliated to University of Calicut)</small>
                            <p className="footer-address">
                                Jawahar Gardens, Lakkidi, Mangalam (po), <br /> Ottapalam, Palakkad, <br /> Kerala. 679301<br />

                            </p>
                        </Col>

                        {/* Center: Logo */}
                        <Col md={4} className="footer-logo text-center">
                            {/* Placeholder logo */}
                            <div className="logo-placeholder">
                                <img src="/law.png" alt="" className="footer-logo-img" />
                            </div>
                        </Col>

                        {/* Right: Contact */}
                        <Col md={4} className="footer-contact text-md-end text-center">
                            <h5 className="footer-heading">Get in Touch</h5>

                            <div className="footer-icons justify-content-md-end justify-content-center">
                                {/* <a
                                    href="https://wa.me/918592884777"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-decoration-none"
                                >
                                    <i className="fa-brands fa-whatsapp"></i>
                                </a> */}

                                <a
                                    href="tel:+919656000005"
                                    className="text-decoration-none"
                                >
                                    <i className="fa-solid fa-phone"></i>
                                </a>

                                <a
                                    href="mailto:admissionenquiry@nehrucolleges.com"
                                    className="text-decoration-none"
                                >
                                    <i className="fa-solid fa-envelope"></i>
                                </a>
                            </div>
                        </Col>

                    </Row>

                    {/* Bottom bar */}
                    <Row>
                        <Col className="footer-bottom text-center">
                            © {new Date().getFullYear()} NEHRU ACADEMY OF LAW. All Rights Reserved.
                        </Col>
                    </Row>
                </Container>
            </footer>
        </>
    )
}

export default LandingPage
