const BASE_URL = 'http://localhost:3000';

export async function getEmployees() {
  const res = await fetch(`${BASE_URL}/employees`);
  if (!res.ok) {
    throw new Error('Error fetching employees');
  }
  return res.json();
}

export async function createEmployee(employee) {
  const res = await fetch(`${BASE_URL}/employees`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(employee),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || 'Error creating employee');
  }

  return res.json();
}
