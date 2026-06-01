// Local Mock API Service to simulate backend since external APIs are not accessible
// This service uses in-memory data to simulate the API endpoints

class MockApiService {
  constructor() {
    // Initialize with sample users from README
    this.users = [
      {
        createdAt: "2025-02-12T06:51:13.411Z",
        username: "Rosalyn59@hotmail.com",
        password: "GjFIrSgyliG8tW5",
        id: "2",
        budgets: [
          { category: "Transportation", amount: 100000, period: "Monthly" },
          { category: "Food", amount: 200000, period: "Monthly" },
          { category: "Housing", amount: 200000, period: "Monthly" }
        ],
        budget: 0
      },
      {
        createdAt: "2025-02-12T04:28:28.334Z",
        username: "Maci94@hotmail.com",
        password: "R0ChVUODGqjwaAF",
        id: "3"
      },
      {
        createdAt: "2025-02-11T17:45:50.993Z",
        username: "Jessy17@hotmail.com",
        password: "Z8dUJaJvPoy4Ahm",
        id: "4"
      },
      {
        createdAt: "2025-02-11T15:39:06.277Z",
        username: "Winona88@gmail.com",
        password: "K1WhMnOMjFPMk7J",
        id: "5"
      }
    ];

    // Initialize with sample expenses from README
    this.expenses = [
      {
        createdAt: "2025-05-26T16:25:04.876Z",
        name: "test",
        amount: "200",
        description: "testing",
        id: "36"
      },
      {
        createdAt: "2025-02-11T14:47:00.000Z",
        name: "Cathy Kessler MD",
        amount: "658.89",
        description: "XSS",
        id: "37"
      },
      {
        createdAt: "2025-05-27T15:33:22.422Z",
        name: "clothing",
        amount: 400,
        description: "buying clothes",
        id: "39"
      },
      {
        createdAt: "2025-05-27T14:56:45.596Z",
        name: "Felix Auer",
        amount: "20",
        description: "estyrh",
        id: "42"
      },
      {
        createdAt: "2025-05-28T00:41:00.648Z",
        name: "Angel Mills",
        amount: 1234,
        description: "FDHFDHGDJHFG FHDHF DJF DH",
        id: "45",
        title: "PENCILS",
        category: "Transportation",
        date: "2025-05-28",
        userId: "2"
      },
      {
        createdAt: "2025-05-26T18:07:16.985Z",
        name: "tuition fees",
        amount: 500,
        description: "My",
        id: "46"
      }
    ];
  }

  // Simulate network delay
  async delay(ms = 300) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Task 1: GET /users?username=example@gmail.com
  async getUserByUsername(username) {
    await this.delay();
    const user = this.users.find(u => u.username === username);
    if (user) {
      return { data: user };
    }
    throw new Error("User not found");
  }

  // Validate user credentials
  async validateUser(username, password) {
    console.log('Mock API: Validating user', username);
    await this.delay();
    const user = this.users.find(u => u.username === username && u.password === password);
    console.log('Mock API: Found user?', !!user);
    if (user) {
      return { data: user };
    }
    throw new Error("Invalid username or password");
  }

  // Task 2: POST /expenses
  async createExpense(expenseData) {
    await this.delay();
    const newExpense = {
      id: String(Math.floor(Math.random() * 10000)),
      createdAt: new Date().toISOString(),
      ...expenseData
    };
    this.expenses.push(newExpense);
    return { data: newExpense };
  }

  // Task 3: GET /expenses/:id
  async getExpenseById(id) {
    await this.delay();
    const expense = this.expenses.find(e => e.id === String(id));
    if (expense) {
      return { data: expense };
    }
    throw new Error("Expense not found");
  }

  // Task 4: GET /expenses
  async getAllExpenses() {
    await this.delay();
    return { data: this.expenses };
  }

  // Task 5: DELETE /expenses/:id
  async deleteExpense(id) {
    await this.delay();
    const index = this.expenses.findIndex(e => e.id === String(id));
    if (index !== -1) {
      const deleted = this.expenses.splice(index, 1)[0];
      return { data: deleted };
    }
    throw new Error("Expense not found");
  }
}

// Export singleton instance
export default new MockApiService();
