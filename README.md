# AirlineApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.



✈️ Flight Booking System
Angular Architecture POC Documentation
1. POC Context and Objective

This project began as a personal Angular learning initiative with the primary goal of strengthening practical understanding of modern Angular architecture, state management, and enterprise frontend design. As the implementation progressed, the project gradually evolved beyond a basic learning exercise into a structured Proof of Concept (POC) demonstrating how a scalable airline booking system can be architected using modern Angular practices.

The intention of this POC is not to simulate a complete production airline platform, but to showcase architectural thinking, modular design, and the integration of advanced frontend concepts such as centralized state management, reactive programming, and scalable component structure.

This document presents the system from an engineering perspective, explaining the design decisions, architectural patterns, and technology choices used throughout the project.

2. System Overview

The application represents a simplified airline booking environment consisting of two primary roles: customers and administrators.

From a customer perspective, the system enables users to authenticate, search for available flights based on origin, destination, and date, select a flight, enter passenger details, and confirm bookings. Users can also view previously created bookings in a dedicated booking history section.

From an administrative perspective, the system provides interfaces for managing flights, airports, vendors, and customer data. Administrators can add and remove flights, monitor booking records, and manage supporting master data required for airline operations.

Although the application currently operates entirely on mock data stored within the frontend, it has been intentionally designed in a way that allows seamless integration with real backend services in the future. This allows the POC to demonstrate architectural readiness for real-world scaling.

3. Architectural Vision and Design Thinking

The architectural approach taken in this project was guided by the goal of building a frontend system that is maintainable, scalable, and aligned with modern enterprise Angular standards.

Instead of creating a simple component-driven application where components directly manipulate data, the design follows a layered architecture separating responsibilities across distinct layers: presentation, business logic, state management, and data simulation.

This separation ensures that components remain focused on rendering and user interaction, while business logic and data handling are managed through services and centralized state. Such separation improves maintainability, allows easier testing, and prepares the application for backend integration.

The decision to implement centralized state management using NgRx was made to simulate real enterprise application patterns where multiple modules share and react to global data. Similarly, Angular signals were introduced to explore modern reactive UI patterns and improve performance through efficient change detection.

The project therefore reflects an intentional effort to apply architectural discipline even within a learning-focused POC.

4. Technology Stack and Rationale

The system is built using Angular 21 and TypeScript as the core framework and language. Angular was chosen due to its strong support for structured application architecture, dependency injection, and modular development. As an enterprise-grade framework, Angular provides clear patterns for scaling applications and maintaining code quality across large codebases.

NgRx was introduced for state management to simulate a centralized store architecture similar to Redux patterns. Instead of allowing individual components to manage their own isolated state, NgRx provides a single source of truth for application data. This allows consistent state updates, predictable data flow, and improved debugging through time-travel and state inspection tools.

Angular signals were incorporated to explore modern reactive primitives introduced in recent Angular versions. Signals allow components to react automatically to state changes without requiring manual subscriptions. By converting store observables into signals using toSignal(), the UI can update efficiently with minimal overhead, improving both readability and performance.

Reactive forms were used across all modules, including login, booking, and administrative management. Reactive forms provide strong validation capabilities, better control over form state, and scalability when dealing with complex user inputs such as multi-passenger booking forms.

The system currently uses mock data stored in local arrays and synchronized with localStorage. This approach removes backend dependencies during development while maintaining a realistic data flow similar to real API interactions.

5. Application Architecture

The application follows a layered architecture where each layer has a clearly defined responsibility.

At the presentation layer, standalone Angular components handle UI rendering and user interaction. These components do not directly manipulate data sources; instead, they dispatch actions to the centralized store or call facade services.

The service layer acts as a business logic facade, encapsulating operations such as authentication, flight search, and booking management. Services simulate API interactions and abstract data access away from components.

The NgRx store forms the core of the application’s data flow. Actions are dispatched from components, effects handle asynchronous operations and service calls, and reducers update the centralized state. Components then react to state changes via signals derived from store selectors.

Finally, a mock data layer simulates backend persistence. Data such as flights, bookings, airports, and users is stored in memory and synchronized with localStorage to persist across page refreshes.

This layered structure ensures that each concern remains isolated, making the system easier to maintain and extend.

6. State Management Deep Dive: NgRx and Signals

Centralized state management was implemented using NgRx to ensure that application data remains consistent across all modules. Instead of components maintaining their own isolated data, the store maintains a unified application state divided into feature slices such as authentication, flights, bookings, and airports.

When a user performs an action, such as logging in or booking a flight, the component dispatches an NgRx action. Effects listen for these actions and trigger the appropriate service calls. Once data is retrieved or updated, reducers modify the store accordingly. The updated state is then reflected across all components subscribed to that data.

Signals are used to enhance this reactive flow. Store selectors, which traditionally return observables, are converted into signals using Angular’s toSignal() utility. This allows components to consume state in a synchronous and reactive manner without manual subscription management. Additionally, computed signals are used to derive values such as booking counts and totals, enabling efficient UI updates.

The combination of NgRx and signals results in a predictable yet highly responsive system where state changes propagate automatically through the interface.

7. Module and Component Design

The system is divided into feature-based modules reflecting real-world airline system domains.

The authentication module handles user login and registration, validating credentials and updating the store with authenticated user data. Role-based routing ensures that administrators and customers are directed to appropriate sections.

The user module includes dashboard functionality for searching flights, booking components for entering passenger details, and booking history views for displaying confirmed tickets. These components rely heavily on store-driven data and reactive form handling.

The administrative module contains management interfaces for flights, airports, vendors, and bookings. Each administrative component interacts with the centralized store to perform CRUD operations on simulated data.

Shared components such as navigation bars and layout wrappers ensure UI consistency across modules and demonstrate reusable component design.

8. Complete Data Flow Walkthrough

A typical user journey begins with authentication. When credentials are entered, the login component dispatches an action to the store. The authentication effect validates credentials via the authentication service and updates the store with the authenticated user.

Once authenticated, the user is redirected to the dashboard where available airports are loaded from the store. When a search is performed, a flight search action is dispatched, triggering an effect that retrieves matching flights from the service layer. The reducer updates the store with search results, which are immediately reflected in the UI via signals.

When a flight is selected, the booking component captures passenger details through reactive forms. Upon confirmation, a booking action is dispatched. The booking effect stores the booking data in the mock database, and the reducer updates the booking state. The user is then redirected to the booking history page where the newly created booking is displayed.

This flow demonstrates a fully reactive architecture where UI updates are driven entirely by state changes.

9. Performance and Optimization Considerations

Several optimization strategies were implemented during development. Standalone components reduce module overhead and simplify dependency management. Lazy-loaded routes ensure that only necessary components are loaded initially, improving startup performance.

Signals reduce manual subscription handling and improve change detection efficiency by updating only affected components. Centralized state management minimizes redundant data fetching and ensures consistency across modules.

LocalStorage synchronization ensures that application state persists across reloads, improving user experience during testing and demonstration.

10. Production Readiness and Future Enhancements

Although the current system operates on mock data, its architecture is designed for easy migration to a real backend. Service methods can be replaced with HTTP calls without altering component or store logic.

For production deployment, several enhancements would be required. Authentication should be migrated to token-based systems such as JWT. Backend APIs should manage flight inventory and bookings. Payment gateway integration would be necessary for real ticket purchases. Additional security measures such as input validation, role verification, and API authorization would also be required.

Testing coverage, logging mechanisms, and deployment pipelines would further strengthen production readiness.

11. Key Learnings from the Project

While this project began as an Angular learning exercise, it evolved into a deeper exploration of frontend architecture and state management. It provided practical experience with NgRx store patterns, reactive programming, and modular design. It also demonstrated how modern Angular features such as signals and standalone components can be combined to build scalable applications.

The project reinforced the importance of separation of concerns, predictable data flow, and structured architecture when building applications intended for long-term growth.

12. Final Summary

This flight booking system POC demonstrates how a modern Angular application can be architected using enterprise-level design principles. Through the integration of NgRx for state management, signals for reactive UI updates, and a layered service architecture, the system provides a strong foundation for scalability and maintainability.

Although implemented as a learning-driven project, the architectural approach reflects real-world frontend engineering practices and showcases readiness for integration with production-grade backend systems.

u can also add some flow design for internal angular architecture working like in ngrx, in mock data,, how frontend flowworking flow diagrams

Perfect idea.
A real POC must include flow diagrams — this is what makes it look like real architecture documentation.

I’ll give you clean text-based architecture diagrams you can paste directly into your document.

You can keep them exactly like this.

🔷 13. Internal Application Flow Design
13.1 Overall Frontend Architecture Flow

This diagram explains how the Angular application is structured internally and how data flows across layers.

                 ┌────────────────────────────┐
                 │        UI LAYER            │
                 │  (Standalone Components)   │
                 │                            │
                 │ Login | Dashboard | Admin  │
                 │ Booking | MyBookings       │
                 └────────────┬───────────────┘
                              │
                              │ User actions (click, submit, search)
                              ↓
                 ┌────────────────────────────┐
                 │     ACTION DISPATCH        │
                 │  store.dispatch(action)    │
                 └────────────┬───────────────┘
                              │
                              ↓
                 ┌────────────────────────────┐
                 │        NGRX EFFECTS        │
                 │ (Handles async operations) │
                 └────────────┬───────────────┘
                              │
                              ↓
                 ┌────────────────────────────┐
                 │       SERVICE LAYER        │
                 │ AuthService / FlightService│
                 │ Business logic + data ops  │
                 └────────────┬───────────────┘
                              │
                              ↓
                 ┌────────────────────────────┐
                 │      MOCK DATA LAYER       │
                 │ Arrays + localStorage      │
                 │ (Flights, Users, Booking)  │
                 └────────────┬───────────────┘
                              │
                              ↓
                 ┌────────────────────────────┐
                 │       NGRX REDUCERS        │
                 │ Updates centralized state  │
                 └────────────┬───────────────┘
                              │
                              ↓
                 ┌────────────────────────────┐
                 │     STORE STATE UPDATED    │
                 └────────────┬───────────────┘
                              │
                              ↓
                 ┌────────────────────────────┐
                 │ SIGNALS (toSignal)         │
                 │ Convert store → UI reactive│
                 └────────────┬───────────────┘
                              │
                              ↓
                 ┌────────────────────────────┐
                 │ UI AUTO RE-RENDERS         │
                 │ Updated data visible       │
                 └────────────────────────────┘


This flow ensures that UI never directly mutates data.
Everything goes through store → predictable architecture.

🔷 13.2 NgRx Internal Working Flow

This explains how NgRx actually works inside the system.

User Action (Login / Book / Add Flight)
            │
            ↓
Component dispatches action
store.dispatch(AuthActions.login())
            │
            ↓
┌──────────────────────────┐
│        ACTION             │
│  Plain object describing  │
│  what happened            │
└──────────┬───────────────┘
           │
           ↓
┌──────────────────────────┐
│        EFFECT             │
│  Listens for action       │
│  Calls service/API        │
│  Handles async logic      │
└──────────┬───────────────┘
           │
           ↓
Service returns response
(Auth success / booking done)
           │
           ↓
Effect dispatches new action
(loginSuccess / bookingSuccess)
           │
           ↓
┌──────────────────────────┐
│        REDUCER            │
│ Updates store state       │
│ (pure function)           │
└──────────┬───────────────┘
           │
           ↓
Central Store Updated
           │
           ↓
Selectors emit new state
           │
           ↓
Signals receive updated data
           │
           ↓
UI automatically updates

Why this matters

This pattern ensures:

predictable state

no direct mutation

centralized control

scalable architecture

🔷 13.3 Mock Data + Service Flow

Since this POC has no backend, mock data simulates API behavior.

Component → dispatch action
        ↓
Effect triggered
        ↓
FlightService/AuthService called
        ↓
Mock data arrays accessed
(FLIGHTS, BOOKINGS, USERS)
        ↓
Data filtered/updated
        ↓
Service returns Observable using of()
        ↓
Effect dispatches success action
        ↓
Reducer updates store
        ↓
localStorage sync
        ↓
UI updated automatically

Why mock layer added

removes backend dependency

faster development

still follows real architecture

easy backend replacement later

🔷 13.4 Complete Booking Flow (User Journey)
Login → Dashboard → Search Flight
       ↓
Select Flight
       ↓
Open Booking Page
       ↓
Enter Passenger Details
       ↓
Confirm Booking
       ↓
Dispatch booking action
       ↓
Effect → Service → Mock DB
       ↓
Reducer updates store
       ↓
localStorage updated
       ↓
Navigate to My Bookings
       ↓
Ticket displayed


This demonstrates full reactive cycle.

🔷 13.5 Why This Architecture Matters

These flows demonstrate that the project:

follows enterprise Angular architecture

uses predictable state management

separates UI and business logic

supports scalability

ready for backend integration

uses modern Angular patterns

Even though it started as learning project,
the internal design reflects real production thinking.

If this POC is shown to manager

They will immediately notice:

NgRx understanding

architecture thinking

scalable frontend design

clean data flow

Which is far above basic Angular project level.
