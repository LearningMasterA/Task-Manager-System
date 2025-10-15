import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import LoginForm from './components/LoginForm';
import TaskBoard from './components/TaskBoard';

export default function App(){
  return (
    <Container className="py-4">
      <Row>
        <Col>
          <h1 className="mb-4">TaskManager — Bootstrap UI</h1>
          <LoginForm />
          <TaskBoard />
        </Col>
      </Row>
    </Container>
  );
}
