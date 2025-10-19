import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

const Second = () => {
  return (
    <div>
      <div className="p-5 mt-5">
        <h3 className="text-center">Create a job-winning Resume in minutes</h3>
        <div className="mt-5 text-center">
          <Container>
            <Row className="justify-content-center g-5">
              <Col xs={12} sm={10} md={6} lg={5}>
                <Card className="p-3 shadow-sm">
                  <Card.Body>
                    <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 384 512" class="fs-1 my-3 text-primary" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M224 136V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24V160H248c-13.2 0-24-10.8-24-24zm64 236c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12v8zm0-64c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12v8zm0-72v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm96-114.1v6.1H256V0h6.1c6.4 0 12.5 2.5 17 7l97.9 98c4.5 4.5 7 10.6 7 16.9z"></path></svg>
                    <Card.Title>Add your information</Card.Title>
                    <Card.Text>
                     Add pre-written examples to each section
                    </Card.Text>
                     <Card.Title>Step 1</Card.Title>
                    
                  </Card.Body>
                </Card>
              </Col>

              <Col xs={12} sm={10} md={6} lg={5}>
                <Card className="p-3 shadow-sm">
                  <Card.Body>
                    <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 32 32" class="fs-1 my-3 text-danger" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M 6 3 L 6 29 L 26 29 L 26 9.5996094 L 25.699219 9.3007812 L 19.699219 3.3007812 L 19.400391 3 L 6 3 z M 8 5 L 18 5 L 18 11 L 24 11 L 24 27 L 8 27 L 8 5 z M 20 6.4003906 L 22.599609 9 L 20 9 L 20 6.4003906 z M 15 13 L 15 18 L 12 18 L 16 22 L 20 18 L 17 18 L 17 13 L 15 13 z M 12 23 L 12 25 L 20 25 L 20 23 L 12 23 z"></path></svg>
                    <Card.Title>Download your Resume</Card.Title>
                    <Card.Text>
                     Download and start applying
                    </Card.Text>
                    <Card.Title>Step 2</Card.Title>
                   
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
      <div className="text-center p-2">
    <button className="text-light p-2 border rounded-2 btn btn-sm" style={{backgroundColor : "rgb(53, 4, 99)"}}>LET'S START</button>
      </div>
    </div>
  );
};

export default Second;
