# 🧭 HelpDesk Pro - Sistema de Chamados

🔗 <a href="https://helpdeskpro-demo.vercel.app" target="_blank">Live Demo (Vercel)</a>  
🔗 <a href="https://github.com/GabrielHolandaCosta/helpdesk-pro-frontend" target="_blank">GitHub Repository</a>

## 📸 Project Preview

<p align="center">
  <img src="./public/preview1.png" width="45%" />
  <img src="./public/preview2.png" width="45%" />
</p>

<p align="center">
  <img src="./public/preview3.png" width="45%" />
  <img src="./public/preview4.png" width="45%" />
</p>

## 🚀 Quick Highlights
- Fully responsive Help Desk for support tickets
- Authentication + session persistence (localStorage)
- Role-based access control (User / Support)
- Complete ticket flow: create, list, detail, messages, status and priority
- Protected routes and 403 Forbidden for unauthorized access
- Mock API (JSON Server) for development
- Built with React, TypeScript, Vite, Tailwind, Zustand
- Feature-based architecture and reusable components
- Basic automated tests (Vitest + React Testing Library)

A front-end help desk application with permission control, business rules, and focus on user experience. Developed with React, TypeScript, and Vite to demonstrate modern front-end development skills.

![HelpDesk Pro](https://img.shields.io/badge/HelpDesk_Pro-Tickets-blue)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)
![Zustand](https://img.shields.io/badge/Zustand-4.5-purple)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3-38B2AC?logo=tailwind-css)
![Vitest](https://img.shields.io/badge/Vitest-1.0-6E9F18?logo=vitest)

## 📋 About the Project

**HelpDesk Pro** is a complete help desk application for opening, tracking, and managing support tickets. It was developed as a portfolio project to demonstrate technical skills in modern front-end development, focusing on **business logic**, **permission control**, and **user experience**.

> **Project focused on demonstrating Front-End decision-making, business rules, and permission control, simulating a real support ticket environment.**

### 🎯 Objective

Create a functional help desk system that demonstrates:
- Authentication and session control
- Permission control by profile (User / Support)
- Well-defined business rules for tickets and messages
- Intuitive and responsive interface
- Best practices in React/TypeScript development

## ✨ Features

### 🔐 1. Authentication (Login)

- **Login Screen** with basic validation
- **Fields**: Email and Password
- **Validation**: Email and password cannot be empty
- **Session**: Stored in localStorage
- **Profiles**: User (client) or Support (admin)
- **Login**: Consumes mock API for authentication flow

### 👥 2. Profile Control (User vs Support)

The system always knows:
- **Who is logged in**
- **What profile** (User or Support)
- **What they can or cannot do**

👉 **This is the heart of the project.**

### 📊 3. Dashboard

**For Support:**
- Sees total tickets (all users)
- Sees open, in progress, and closed counts (global)

**For User:**
- Sees only their own ticket counts
- Sees their open, in progress, and closed tickets

### 🧾 4. Tickets (Core of the System)

**Access:**
- **Support**: Sees and manages all tickets
- **User**: Sees and manages only their own tickets

#### ✍️ Create Ticket

**User:**
- Creates ticket automatically linked to them
- Chooses category (Bug, Feature, Billing, Support), priority, title, description

**Support:**
- Same creation flow; can view all tickets afterward

#### 📄 Ticket Detail

- View title, description, category, priority, status
- **Message history**: All replies in chronological order
- **Reply**: User and Support can send messages (with business rules for status)

#### 📌 Ticket Status

**Possible statuses:**
- Open
- In Progress
- Waiting User
- Closed

**Who can change:**
- **User**: Cannot change status manually; status updates by rule when they reply
- **Support**: Can change status and priority at any time

**Business rules:**
- When **Support** replies → status becomes `InProgress`
- When **User** replies → status becomes `WaitingUser`
- **Closed** tickets do not accept new messages

#### 🗑️ Other Actions

- **Support** can close any ticket
- **User** can close only their own tickets (when applicable by rule)

### 🚫 5. UI Blocking & Forbidden

- **403 Forbidden**: Shown when User tries to access Support-only resources (if any)
- **Protected routes**: Unauthenticated users redirect to login
- **Clear feedback**: Toasts for success/error, empty states, loading states

### 🎨 6. User Experience (UX)

**Details that matter:**
- ✅ Toast notifications (react-hot-toast)
- ✅ Loading states
- ✅ Empty states (no tickets)
- ✅ Form validation and error messages
- ✅ Consistent layout (Tailwind)
- ✅ Responsive design

### 🚫 7. 404 & 403 Pages

- **404**: Handling of not found routes; link back to dashboard
- **403**: Forbidden page for unauthorized access

### 🧪 8. Automated Tests

- **Vitest** + **React Testing Library**
- Tests for ticket list, create ticket form, and validation flows
- Run with `npm run test` or `npm run test:ui`

## 🛠️ Technologies Used

- **React 18.2.0** - JavaScript library for building interfaces
- **TypeScript 5.3** - JavaScript superset with static typing
- **Vite 5.0** - Modern and fast build tool
- **React Router DOM 6.20** - Routing for React applications
- **Zustand 4.5** - Lightweight state management (auth, tickets, UI)
- **Axios** - HTTP client with interceptors (token, 401 logout)
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **date-fns** - Date formatting and manipulation
- **react-hot-toast** - Toast notifications
- **Vitest + React Testing Library** - Unit and component tests
- **JSON Server** - Mock REST API for development

## 📦 Installation

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Steps

1. Clone the repository:
```bash
git clone https://github.com/GabrielHolandaCosta/helpdesk-pro-frontend.git
cd helpdesk-pro-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the mock API server (in one terminal):
```bash
npm run server:mock
```

> **Note:** This project uses ES Modules. If you see `require is not defined` when running the mock server, ensure the script is ESM-compatible or rename it to `mock-server.cjs` and use `require` in that file.

4. Start the development server (in another terminal):
```bash
npm run dev
```

5. Access in browser:
```
http://localhost:5173
```

## 🚀 Available Scripts

- `npm run dev` - Starts development server
- `npm run build` - Creates production build
- `npm run preview` - Preview production build
- `npm run test` - Runs tests
- `npm run test:ui` - Runs tests with Vitest UI
- `npm run server:mock` - Starts mock API server (port 3001)

## 🔑 How to Use

### Login

Use the mock credentials to log in:

**User (client):**
- Email: `user@test.com`
- Password: `senha123`

**Support (admin):**
- Email: `support@test.com`
- Password: `senha123`

### Ticket Management

**As User:**
1. Go to **Chamados** in the menu
2. Click **Novo Chamado** to create a ticket (category, priority, title, description)
3. See only your tickets; open one to view detail and reply
4. Reply to tickets; status updates automatically (e.g. to Waiting User when you reply)
5. Close your own tickets when allowed

**As Support:**
1. Go to **Chamados** to see all tickets
2. Open any ticket to view messages and update status/priority
3. Reply to tickets; status can go to In Progress
4. Close any ticket
5. Use filters (status, priority, search) on the list

### Dashboard

**Support sees:** Global counts (all tickets by status).  
**User sees:** Only their own ticket counts.

## 📋 Business Rules

### Permission Control

#### 🛠️ Support

**Tickets:**
- ✅ Can see all tickets
- ✅ Can reply to any ticket
- ✅ Can change status and priority
- ✅ Can close any ticket
- ✅ Sees global dashboard stats

#### 👤 User

**Tickets:**
- ✅ Can create tickets (assigned to themselves)
- ✅ Can see only their own tickets
- ✅ Can reply to their own tickets
- ✅ Can close their own tickets (when applicable)
- ❌ Cannot change status or priority manually
- ❌ Cannot see or manage other users’ tickets

**Dashboard:**
- ✅ Sees only their own ticket stats

### Status Rules

- **Support replies** → status becomes `InProgress`
- **User replies** → status becomes `WaitingUser`
- **Closed** → no new messages allowed
- Only Support can set status/priority manually

## 💾 Data Storage

Development uses a **mock API** (JSON Server / custom script in `scripts/mock-server.js`) on port 3001. The front-end uses **Axios** and optionally **localStorage** for session (token/user). Configure `VITE_API_URL` in `.env` for production to point to a real backend.

> **Note:** For production, replace the mock API with a real backend; session can remain token-based with your API. If you face issues with the mock server (e.g. `require is not defined`), ensure the script is compatible with ESM or use a `.cjs` extension and CommonJS.

## 🎨 Design Features

- **Tailwind CSS**: Utility-first styling, consistent spacing and colors
- **Components**: Button, Input, Select, Textarea, Badge, Layout, Loading, EmptyState
- **Responsiveness**: Layout works on mobile, tablet, and desktop
- **Feedback**: Toasts, loading states, empty states, form validation messages

## 📱 Responsiveness

The project is fully responsive and works on:
- 📱 **Mobile** (320px+)
- 📱 **Tablet** (768px+)
- 💻 **Desktop** (1024px+)

## 🔒 Protected Routes

- **Public**: `/login`
- **Protected**: `/`, `/tickets`, `/tickets/new`, `/tickets/:id` (require authentication)
- **403**: Forbidden page for unauthorized access
- **404**: Not found for invalid paths

Unauthenticated users are redirected to `/login`.

## 📁 Project Structure

```
helpDeskPro/
├── src/
│   ├── app/                    # Application shell & bootstrap
│   │   ├── main.tsx            # Entry point
│   │   └── routes/
│   │       ├── index.tsx       # Route definitions
│   │       └── ProtectedRoute.tsx
│   ├── core/                   # Domain primitives (shared across app)
│   │   ├── types/
│   │   │   └── index.ts        # User, Ticket, Message, enums
│   │   └── constants/
│   │       └── index.ts        # ROUTES, API_BASE_URL, TICKET_*
│   ├── features/               # Feature modules
│   │   ├── auth/
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.ts
│   │   │   └── pages/
│   │   │       └── LoginPage.tsx
│   │   ├── dashboard/
│   │   │   └── pages/
│   │   │       └── DashboardPage.tsx
│   │   └── tickets/
│   │       ├── pages/
│   │       │   ├── TicketListPage.tsx
│   │       │   ├── TicketDetailPage.tsx
│   │       │   └── CreateTicketPage.tsx
│   │       └── __tests__/
│   │           ├── TicketList.test.tsx
│   │           └── CreateTicket.test.tsx
│   ├── shared/                 # Shared UI & infrastructure
│   │   ├── api/
│   │   │   └── index.ts        # Axios client, auth/ticket/message services
│   │   ├── components/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Layout.tsx
│   │   │   ├── Loading.tsx
│   │   │   └── EmptyState.tsx
│   │   └── pages/
│   │       ├── NotFoundPage.tsx
│   │       └── ForbiddenPage.tsx
│   ├── store/                  # Global state (Zustand)
│   │   ├── authStore.ts
│   │   ├── ticketStore.ts
│   │   └── uiStore.ts
│   ├── tests/
│   │   └── setup.ts
│   ├── index.css
│   └── vite-env.d.ts
├── scripts/
│   └── mock-server.js
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## ⚠️ Important Note

This is a **Front-End project** focused on demonstrating:
- Well-defined **business rules** (tickets, status, messages)
- **Permission control** by profile (User / Support)
- **User experience** (UX) and feedback
- Professional **code organization** (feature-based, Zustand, typed API)
- **Tests** with Vitest and React Testing Library

**Technologies and Concepts Demonstrated:**
- State management (Zustand)
- Protected routing
- API consumption (Axios, mock server)
- Form validation and business rules
- Responsive interface
- Modern TypeScript and React

> **Technical Note**: The project uses a mock API for development. In production, connect to a real backend via `VITE_API_URL`.

## 🚧 Future Improvements

**Technical Priority:**
- [ ] E2E tests (Playwright or Cypress)
- [ ] Integration with real API (backend)
- [ ] Pagination for ticket list
- [ ] Stronger form validation (e.g. Zod)

**Features:**
- [ ] File attachments on tickets
- [ ] Internationalization (i18n)
- [ ] Advanced filters (date, category)
- [ ] Export reports (CSV, PDF)
- [ ] Dashboard charts
- [ ] Real-time updates (WebSocket)
- [ ] Dark mode

## 📄 License

This project is open source and available under the MIT license.

## 👨‍💻 Author

Project developed as part of my professional portfolio, focusing on modern Front-End, business rules, and user experience. Demonstrates skills in React, TypeScript, permission control, and clean architecture.

## 🙏 Acknowledgments

This project was developed following React and TypeScript best practices, with emphasis on clean code, feature-based structure, and user experience.

---

**Developed with ❤️ using React, TypeScript, Vite, Zustand, and Tailwind CSS**
