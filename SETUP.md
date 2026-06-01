# Personal Finance Tracker - Setup Instructions

## Overview
This is a React Native mobile application built with Expo that implements a Personal Finance Tracker. Since the external MockAPI endpoints are not accessible, the app uses a local mock API service that simulates the backend functionality.

## Tasks Implemented
All 5 tasks from the README have been completed:

1. **Task 1**: Login page with username/password validation using GET API simulation
2. **Task 2**: Add expense form with POST API simulation
3. **Task 3**: Expense detail view using GET API by ID
4. **Task 4**: Dashboard displaying all expenses using GET API
5. **Task 5**: Delete expense functionality using DELETE API

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (install with: `npm install -g expo-cli`)

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   or
   ```bash
   expo start
   ```

3. **Run on your preferred platform:**
   - Press `a` to run on Android emulator
   - Press `i` to run on iOS simulator
   - Press `w` to run in web browser
   - Scan the QR code with Expo Go app on your mobile device

## Demo Credentials
Use the following credentials to login:
- **Username**: Rosalyn59@hotmail.com
- **Password**: GjFIrSgyliG8tW5

Or use any of the other users from the sample data in the README.

## Project Structure
```
mobile/
├── App.js                          # Main entry point with navigation
├── package.json                    # Dependencies and scripts
├── app.json                        # Expo configuration
├── babel.config.js                 # Babel configuration
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js          # Login page (Task 1)
│   │   ├── DashboardScreen.js     # Dashboard with expenses list (Task 4, 5)
│   │   ├── AddExpenseScreen.js     # Add expense form (Task 2)
│   │   └── ExpenseDetailScreen.js  # Expense detail view (Task 3)
│   └── services/
│       ├── api.js                  # API service with mock/real API switch
│       └── mockApi.js              # Local mock API implementation
└── assets/                         # App assets (icons, splash screens)
```

## Features
- **Login System**: Validates user credentials against mock user data
- **Expense Management**: Create, read, and delete expenses
- **Dashboard**: View all expenses with total amount calculation
- **Input Validation**: All forms include client-side validation
- **Error Handling**: User-friendly error messages for all operations
- **Refresh Functionality**: Pull-to-refresh on expense list
- **Responsive Design**: Works on Android, iOS, and web

## Switching to Real API
When the external MockAPI becomes accessible, you can switch to the real API by modifying `src/services/api.js`:

```javascript
constructor() {
  this.useMock = false; // Change to false to use real API
}
```

## Technologies Used
- React Native
- Expo
- React Navigation (Native Stack)
- Axios (for API calls - ready for real API integration)
- AsyncStorage-ready structure (for future local persistence)

## Testing
The app can be tested using Expo CLI as specified in the requirements:
```bash
npm start
```

Then follow the on-screen instructions to run on your preferred platform.

## Notes
- The mock API service simulates network delays for a realistic experience
- All data is stored in-memory and will reset when the app restarts
- The app follows the design shown in the Figma screenshots
- Input validation is implemented on all forms
- Error messages are displayed for failed operations
