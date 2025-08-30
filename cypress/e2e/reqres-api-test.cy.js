describe('Reqres.in API Testing with Cypress', () => {

  const baseUrl = 'https://reqres.in/api';
  const headers = {
    'x-api-key': 'reqres-free-v1',
  };

  it('GET Users List', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/users?page=2`,
      headers
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('data');
      expect(response.body.data).to.be.an('array');
    });
  });

  it('GET Single User', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/users/2`,
      headers
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.data).to.have.property('id', 2);
    });
  });

  it('GET Single User Not Found', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/users/23`,
      headers,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it('POST Create User', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/users`,
      headers,
      body: {
        name: "burhanuddin",
        job: "SQA"
      }
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('name', 'burhanuddin');
      expect(response.body).to.have.property('job', 'SQA');
    });
  });

  it('PUT Update User', () => {
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/users/2`,
      headers,
      body: {
        name: "morpheus",
        job: "zion resident"
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('job', 'zion resident');
    });
  });

  it('PATCH Update User', () => {
    cy.request({
      method: 'PATCH',
      url: `${baseUrl}/users/2`,
      headers,
      body: {
        job: "zion captain"
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('job', 'zion captain');
    });
  });

  it('DELETE User', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/users/2`,
      headers
    }).then((response) => {
      expect(response.status).to.eq(204);
    });
  });

  it('POST Register User - Successful', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/register`,
      headers,
      body: {
        email: "eve.holt@reqres.in",
        password: "pistol"
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('token');
    });
  });

  it('POST Login User - Successful', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/login`,
      headers,
      body: {
        email: "eve.holt@reqres.in",
        password: "cityslicka"
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('token');
    });
  });

});
