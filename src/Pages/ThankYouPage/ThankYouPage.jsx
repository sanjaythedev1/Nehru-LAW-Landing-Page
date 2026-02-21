import React from 'react'
import './ThankYouPage.css'
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { CheckCircleFill } from "react-bootstrap-icons";
import Header from '../../components/Header';

const ThankYouPage = () => {
    return (
        <>
            <Header />
            <div
                className="d-flex align-items-center justify-content-center"
                style={{
                    minHeight: "100vh",
                    background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
                }}
            >
                <Container>
                    <Row className="justify-content-center">
                        <Col xs={12} sm={10} md={8} lg={6}>
                            <Card className="text-center shadow-lg border-0 p-4 rounded-4">
                                <Card.Body>

                                    {/* Tick Icon */}
                                    <div className="mb-4">
                                        <CheckCircleFill
                                            size={80}
                                            color="#28a745"
                                        />
                                    </div>

                                    {/* Heading */}
                                    <h2 className="fw-bold mb-3">
                                        Thank You!
                                    </h2>

                                    {/* Content */}
                                    <p className="text-muted mb-4">
                                        Your form has been successfully submitted.
                                        We truly appreciate your time and interest.
                                        Our team will get back to you shortly with the next steps.
                                    </p>

                                    {/* Optional Button */}
                                    <h6>Explore Our College</h6>
                                    <Button variant="outline-dark" href="https://nal.net.in/" target="_blank">
                                        <small><strong> Nehru Academy of Law</strong></small>
                                    </Button>

                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/*========= Footer========== */}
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

export default ThankYouPage
