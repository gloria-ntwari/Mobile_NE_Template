import mockApi from './mockApi';

// API service that can switch between mock and real API
// Currently using mock API since external APIs are not accessible

const API_BASE_URL = 'https://67ac71475853dfff53dab929.mockapi.io/api/v1';

class ApiService {
  constructor() {
    this.useMock = true; // Set to false when real API is accessible
  }

  // Helper to determine which service to use
  get service() {
    return this.useMock ? mockApi : this;
  }

  // Task 1: GET /users?username=example@gmail.com
  async getUserByUsername(username) {
    if (this.useMock) {
      return mockApi.getUserByUsername(username);
    }
    // Real API implementation (when accessible)
    try {
      const response = await fetch(`${API_BASE_URL}/users?username=${username}`);
      if (!response.ok) throw new Error('User not found');
      const data = await response.json();
      return { data: data[0] };
    } catch (error) {
      throw error;
    }
  }

  // Validate user credentials
  async validateUser(username, password) {
    if (this.useMock) {
      return mockApi.validateUser(username, password);
    }
    // Real API implementation
    try {
      const response = await fetch(`${API_BASE_URL}/users?username=${username}`);
      if (!response.ok) throw new Error('User not found');
      const users = await response.json();
      const user = users.find(u => u.password === password);
      if (!user) throw new Error('Invalid password');
      return { data: user };
    } catch (error) {
      throw error;
    }
  }

  // Task 2: POST /expenses
  async createExpense(expenseData) {
    if (this.useMock) {
      return mockApi.createExpense(expenseData);
    }
    // Real API implementation
    try {
      const response = await fetch(`${API_BASE_URL}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseData)
      });
      if (!response.ok) throw new Error('Failed to create expense');
      const data = await response.json();
      return { data };
    } catch (error) {
      throw error;
    }
  }

  // Task 3: GET /expenses/:id
  async getExpenseById(id) {
    if (this.useMock) {
      return mockApi.getExpenseById(id);
    }
    // Real API implementation
    try {
      const response = await fetch(`${API_BASE_URL}/expenses/${id}`);
      if (!response.ok) throw new Error('Expense not found');
      const data = await response.json();
      return { data };
    } catch (error) {
      throw error;
    }
  }

  // Task 4: GET /expenses
  async getAllExpenses() {
    if (this.useMock) {
      return mockApi.getAllExpenses();
    }
    // Real API implementation
    try {
      const response = await fetch(`${API_BASE_URL}/expenses`);
      if (!response.ok) throw new Error('Failed to fetch expenses');
      const data = await response.json();
      return { data };
    } catch (error) {
      throw error;
    }
  }

  // Task 5: DELETE /expenses/:id
  async deleteExpense(id) {
    if (this.useMock) {
      return mockApi.deleteExpense(id);
    }
    // Real API implementation
    try {
      const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete expense');
      const data = await response.json();
      return { data };
    } catch (error) {
      throw error;
    }
  }
}

export default new ApiService();
