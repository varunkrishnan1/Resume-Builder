import React from "react";
import "./Home.css";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link } from "react-router-dom";

const Home = () => {
  const styles = {
    box: {
      backgroundImage:
        "url('https://www.cpasitesolutions.com/cpa-websites/wp-content/uploads/2024/06/local-seo-for-bookeepers-1.png')",
      width: "100%",
      backgroundSize: "cover",
      backgroundAttachment: "fixed",
      height: 500,
    },
    box2 : {
      backgroundImage :"url(https://www.icu.ac.jp/en/assets/img/academics/ph_gs_ma_01.jpg)",
      width : "100%",
      backgroundSize: "cover",
      backgroundAttachment: "fixed",
      height: 600,
    }
  };
  return (
    <div>
      <div style={styles.box}>
        <div className="d-flex justify-content-center">
          <div className="text-center">
            <Card
              style={{
                width: "23rem",
                position: "relative",
                top: 150,
                backgroundColor: "rgba(250, 235, 215, 0.29)",
                border: "1px solid white",
              }}
            >
              <Card.Body>
                <Card.Title className="fw-bold">
                  Designed to get hired.
                </Card.Title>
                <Card.Text style={{ fontWeight: "bold" }}>
                  Your skills, your story, your next job — all in one.
                </Card.Text>
                <Link to={"/second"}>
                 <Button
                  className="btn"
                  style={{
                    backgroundColor: "#350463",
                    padding: 4,
                    fontSize: 12,
                    boxShadow:
                      " rgba(0, 0, 0, 0.2) 0px 2px 4px -1px, rgba(0, 0, 0, 0.14) 0px 4px 5px 0px, rgba(0, 0, 0, 0.12) 0px 1px 10px 0px",
                  }}
                >
                  MAKE YOUR RESUME
                </Button>
                </Link>
               
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-center">Tools</h2>
        <div>
          <Container>
            <Row>
              <Col>
                  <h4>Resume</h4>
                  <p>Create unlimited new resumes and easily edit them afterwards.</p><br/>
                  <h4>Cover Letters</h4>
                  <p>Easily write professional cover letters.</p><br/>
                  <h4>Jobs</h4>
                  <p>Automatically receive new and relevant job postings.</p><br/>
                  <h4>Applications</h4>
                  <p>Effortlessly manage and track your job applications in an organized manner.</p>
              </Col>
              <Col>
                  <img width={450} height={450} src={'https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png'} alt="Image" />
              </Col>
            </Row>
          </Container>
        </div>
      </div>

      <div style={styles.box2}>
      </div>
        <div className="mt-4">
        <h3 style={{fontWeight : "bold"}} className="text-center">Testimony</h3><br></br>
         <div>
          <Container>
            <Row>
              <Col md={7}>
                  <h4 style={{fontWeight : "bold"}}>Trusted by professionals worldwide.</h4>
                  <p>At LiveCareer, we don't just help you create résumés — we help you land the job.<br/> Whether you're a seasoned professional or just starting out, our tools are designed to <br/> get results.</p><br/>
                  <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p><br/>
                  <p>Join thousands of job-seekers who've fast-tracked their careers with a résumé that <br/> truly stands out.</p>
              </Col>
              <Col xs={2} sm={2} md={1}>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png'} alt="Image1"/><br/><br></br>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png'} alt="Image1"/><br/><br></br>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png'} alt="Image1"/>
              </Col>
              <Col xs={2} sm={2} md={1}>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png'} alt="Image1"/><br/><br></br>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png'} alt="Image1"/><br/><br></br>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png'} alt="Image1"/>
              </Col>
               <Col xs={2} sm={2} md={1}>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png'} alt="Image1"/><br/><br></br>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png'} alt="Image1"/><br/><br></br>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png'} alt="Image1"/>
              </Col>
               <Col xs={2} sm={2} md={1}>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png'} alt="Image1"/><br/><br></br>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png'} alt="Image1"/><br/><br></br>
                 <img width={70} height={70} src={'https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png'} alt="Image1"/>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </div>
  );
};

export default Home;
