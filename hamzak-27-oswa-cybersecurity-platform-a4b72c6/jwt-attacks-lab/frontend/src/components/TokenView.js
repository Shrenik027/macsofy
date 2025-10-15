import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

function TokenView() {
  const { token, getDecodedToken } = useAuth();
  const decoded = getDecodedToken();
  
  return (
    <Container>
      <Card className="bg-light">
        <Card.Header><h4>JWT Token Viewer</h4></Card.Header>
        <Card.Body>
          <h6>Raw Token:</h6>
          <div className="jwt-token-display mb-3" style={{fontSize: '0.8rem'}}>
            {token}
          </div>
          
          {decoded && (
            <>
              <h6>Decoded Header:</h6>
              <pre className="bg-dark text-light p-2 mb-3">
                {JSON.stringify(decoded, null, 2)}
              </pre>
            </>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default TokenView;