import React from 'react';
import { Container, Card, Alert, Badge } from 'react-bootstrap';

function WeakSecret() {
  return (
    <Container>
      <Card className="bg-light">
        <Card.Header className="bg-warning text-dark">
          <h4><i className="fas fa-unlock me-2"></i>Weak Secret Challenge</h4>
        </Card.Header>
        <Card.Body>
          <Alert variant="warning">
            <h5>Challenge: Crack Weak JWT Secrets</h5>
            <p>This challenge involves cracking JWT tokens signed with weak HMAC secrets using dictionary attacks.</p>
            <Badge bg="warning">Difficulty: Medium</Badge>
          </Alert>
          
          <Alert variant="info">
            <h6>Implementation Status</h6>
            <p>This challenge component is a placeholder. Full implementation includes:</p>
            <ul>
              <li>Token with weak secret (e.g., "secret", "password")</li>
              <li>Dictionary attack simulation</li>
              <li>Brute force cracking interface</li>
              <li>Flag: <code>OSWA{JWT_WEAK_SECRET_CRACKED}</code></li>
            </ul>
          </Alert>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default WeakSecret;