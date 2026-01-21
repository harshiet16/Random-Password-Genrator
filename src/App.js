import React, { useState } from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { FaCopy, FaSyncAlt } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let characters = "";
    if (includeUppercase) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) characters += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) characters += "0123456789";
    if (includeSymbols) characters += "!@#$%^&*()_-+=<>?";

    if (characters.length === 0) {
      toast.error("Select at least one option!");
      console.log("No character types selected");
      return;
    }

    let generatedPassword = "";
    for (let i = 0; i < length; i++) {
      let randomIndex = Math.floor(Math.random() * characters.length);
      generatedPassword += characters[randomIndex];
    }

    setPassword(generatedPassword);
    toast.success("Password Generated!");
  };

  const copyToClipboard = () => {
    if (!password) {
      toast.error("Generate a password first!");
      return;
    }
    navigator.clipboard.writeText(password);
    toast.success("Copied to Clipboard!");
  };

  return (
    <Container className="mt-5">
      <ToastContainer />
      <Row className="justify-content-center">
        <Col md={6} className="text-center">
          <h2 className="mb-4">🔐 Random Password Generator</h2>

          <InputGroup className="mb-3">
            <Form.Control type="text" value={password} readOnly />
            <Button variant="success" onClick={copyToClipboard}>
              <FaCopy /> Copy
            </Button>
          </InputGroup>

          <Form>
            <Form.Group>
              <Form.Label>Password Length: {length}</Form.Label>
              <Form.Range
                min="6"
                max="30"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
              />
            </Form.Group>

            <Form.Check
              type="checkbox"
              label="Include Uppercase Letters"
              checked={includeUppercase}
              onChange={() => setIncludeUppercase(!includeUppercase)}
            />
            <Form.Check
              type="checkbox"
              label="Include Lowercase Letters"
              checked={includeLowercase}
              onChange={() => setIncludeLowercase(!includeLowercase)}
            />
            <Form.Check
              type="checkbox"
              label="Include Numbers"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
            />
            <Form.Check
              type="checkbox"
              label="Include Symbols"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols(!includeSymbols)}
            />

            <Button className="mt-3 w-100" variant="primary" onClick={generatePassword}>
              <FaSyncAlt /> Generate Password
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
