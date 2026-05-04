import { test, expect } from '@playwright/test';

const BASE_URL = 'https://reqres.in/api';

let userId;

test.describe('Reqres API Automation', () => {

  test('Create a user', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/users`, {
      headers: {
        "x-api-key": "reqres_66f608ca2da14fcfbda8a7bc6cf8637b",
        "Content-Type": "application/json"
      },
      data:{
  "name": "PadmaSree",
  "job": "QA Engineer"
}
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    userId = body.id;
    console.log(userId)
    expect(body.name).toBe('PadmaSree');
    expect(body.job).toBe('QA Engineer');
  });


test('Get user details', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users/2`, {
    headers: { "x-api-key": "reqres_66f608ca2da14fcfbda8a7bc6cf8637b" }
  });
  expect([200, 404]).toContain(response.status());

  const body = await response.json();
  expect(body.data.id).toBe(2);
});




  test('Update user name', async ({ request }) => {
    const response = await request.put(`${BASE_URL}/users/2`, {
     headers: {
        "x-api-key": "reqres_66f608ca2da14fcfbda8a7bc6cf8637b",
        "Content-Type": "application/json"
      },
      data: {
        name: 'Prasad',
        job: 'junior QA Engineer'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe('Prasad');
    expect(body.job).toBe('junior QA Engineer');
  });

});