NE Mobile Practical
Figma Design: https://www.figma.com/design/gGQq7DcdUnH1mzTAfOJxTg/Codia-AI-Design--Screenshot-to-Editable-Figma-Design--Community-?node-id=0-1&p=f&t=RjRsmF8cBJt0npvl-0

Architecture: https://app.diagrams.net/#G1B69eahDNac3niq5cCM7eTroQhmRSm4W8#%7B%22pageId%22%3A%22YW2vGwZgNaRBviAG8Qab%22%7D
Data flow:
https://www.mermaidchart.com/app/projects/414bae00-7de8-4cb6-8ef8-36a05e60750f/diagrams/d18a1907-5319-4e23-ac69-8f8816a195eb/version/v0.1/edit


1. INTEGRATED SITUATION
Project description
ABCD Ltd is a software development company based in Kigall City. The company
specializes in creating innovative software solutions to help individuals and
businesses manage their finances better.
ABCD Ltd recently won n tender to develop a "Personal Finance Tracker" mobile
application. As part of the mobile application development team, your role is tn
create a cross-platform mobile app that will be compatible with Android and iOS
platforms.
The app should enable users to track their daily expenses, net budgets, receive
notifications for budget limits, and visualize their spending habits on the
dashboard. The application should work seamlessly an both Android and iOS
platforms.
The app must include basic functionalities for data input, storage, and retrieval
while providing
standards.using
a user-friendly interface that adheres to industry
https://mockapi.io/projects/7nc71475853d053dab929
endpoints below to manage expenses and users respectively:
- https://67ac71475853dfff53dab929.mockapi.io/api/v1/users
-https://67ac71475853dfff53dab929.mockapi.io/api/v1/expenses

Sample data at:https://67ac71475853dfff53dab929.mockapi.io/api/v1/users

{
"createdAt": "2025-02-12T06:51:13.411Z",
"username": "Rosalyn59@hotmail.com",
"password": "GjFIrSgyliG8tW5",
"id": "2",
"budgets": [
{
"category": "Transportation",
"amount": 100000,
"period": "Monthly"
},
{
"category": "Food",
"amount": 200000,
"period": "Monthly"
},
{
"category": "Housing",
"amount": 200000,
"period": "Monthly"
}
],
"budget": 0
},
{
"createdAt": "2025-02-12T04:28:28.334Z",
"username": "Maci94@hotmail.com",
"password": "R0ChVUODGqjwaAF",
"id": "3"
},
{
"createdAt": "2025-02-11T17:45:50.993Z",
"username": "Jessy17@hotmail.com",
"password": "Z8dUJaJvPoy4Ahm",
"id": "4"
},
{
"createdAt": "2025-02-11T15:39:06.277Z",
"username": "Winona88@gmail.com",
"password": "K1WhMnOMjFPMk7J",
"id": "5"
},
Sample data at: https://67ac71475853dfff53dab929.mockapi.io/api/v1/expenses
[
{
"createdAt": "2025-05-26T16:25:04.876Z",
"name": "test",
"amount": "200",
"description": "testing ",
"id": "36"
},
{
"createdAt": "2025-02-11T14:47:00.000Z",
"name": "Cathy Kessler MD",
"amount": "658.89",
"description": "XSS",
"id": "37"
},
{
"createdAt": "2025-05-27T15:33:22.422Z",
"name": "clothing",
"amount": 400,
"description": "buying clothes",
"id": "39"
},
{
"createdAt": "2025-05-27T14:56:45.596Z",
"name": "Felix Auer",
"amount": "20",
"description": "estyrh",
"id": "42"
},
{
"createdAt": "2025-05-27T14:56:45.596Z",
"name": "Felix Auer",
"amount": "20",
"description": "estyrh",
"id": "43"
},
{
"createdAt": "2025-05-27T14:56:45.596Z",
"name": "Felix Aue",
"amount": "30",
"description": "estyrh",
"id": "44"
},
{
"createdAt": "2025-05-28T00:41:00.648Z",
"name": "Angel Mills",
"amount": 1234,
"description": "FDHFDHGDJHFG FHDHF DJF DH",
"id": "45",
"title": "PENCILS",
"category": "Transportation",
"date": "2025-05-28",
"userId": "2"
},
{
"createdAt": "2025-05-26T18:07:16.985Z",
"name": "tuition fees",
"amount": 500,
"description": "My",
"id": "46"
},
{
"createdAt": "2025-05-26T23:31:37.376Z",
"name": "tuition fees",
"amount": 500,
"description": "My",
"id": "47"
},
{
"createdAt": "2025-05-27T14:06:25.139Z",
"name": "a",
"amount": 1,
"description": "w",
"id": "48"
},

As a mobile application developer, you are tasked to develop Personal Finance
Tracker mobile app as described below:
TASKS
1. Task 1
Allow users to login using valid username and password found in users
Rwandao
GET API >/users?username=exampleagmail.com
2. Task 2
User creates a new expense using POST API >/expenses
3. Task 3
User opens an expense created above and show its details using GET API
>/expenses/(expenseld)
4. Task 4
Display all expenses using API GET /expenses

MockAPI is a simple tool that lets you easily mock up APIs, generate custom data, and perform operations on it using the RESTful interface. MockAPI is meant to be used as a prototyping/testing/learning tool.

5. Task 5
Delete a specific using DELETE API >/expenses/(expenseld)
Instructions:
In the first hour, you should read carefully the problem to be solved
and writing down appropriate designs including but not limited to the
Data flow diagram, architecture of your application, outline appropriate
endpoints to be developed and pages that need to be developed.
Android application should be built using React Native
Input must be validated where applicable
iv)
Handie errors and validations, in case of any error or exception users
should see relevant message of what wrong
v)
Interaction with backend APIs should be done using axios library.
vi)
Testing mobile applications should be done using the expo cli package.