import React from 'react';
import { Container, Navbar } from 'react-bootstrap';

function Header() {
  return (
    <div>
      <Navbar className="bg-warning">
        <Container>
          <Navbar.Brand className="text-light fw-bolder">
            <img
              alt=""
              src="https://cdn.dribbble.com/users/221753/screenshots/1214929/dribbl_counter.gif"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            Automatic Counter App
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
  );
}

export default Header;
