# Project Rules: Installment Payment Tracker MVP

## 1. Project Context & Scope
- **Purpose**: A lightweight frontend MVP for freelance studios / small teams to track installment payments across projects and team members (replacing error-prone spreadsheets).
- **Core User Flow (Single Closed Loop)**:
  1. Submit a payment entry (`projectName`, `memberAlias`, `installmentLabel` / `date`, `amount`, `status`).
  2. Client-side validation + simulated async API call (supporting loading, success, and simulated failure/retry states).
  3. Real-time aggregation summary grouped by **Project** and by **Member**, plus a filterable transaction list.
- **Strict Out-of-Scope (DO NOT IMPLEMENT)**:
  - Excel/CSV import or export.
  - Real backend database, authentication, or role-based access control.
  - Complex accounting, tax calculations, or multi-currency conversion.

## 2. Tech Stack & Coding Standards
- **Framework**: Nuxt 4 (Vue 3 `<script setup lang="ts">`, Composition API).
- **UI & Styling**: Element Plus (`el-form`, `el-table`, `el-card`, `el-select`, `el-message`, etc.) + UnoCSS utility classes for responsive layout (Desktop & Mobile RWD).
- **Architecture**:
  - Keep components modular and single-responsibility (e.g., `PaymentForm.vue`, `SummaryCards.vue`, `PaymentTable.vue`).
  - Isolate mock data and simulated API latency/error triggers in `composables/` or `services/` (e.g., `usePaymentApi.ts`), keeping UI components clean.
  - Use strict TypeScript interfaces for all payment records and summary aggregations.

## 3. Security & Data Privacy Guardrails
- **XSS Prevention**: NEVER use `v-html` or dynamic HTML injection. Rely strictly on Vue's default text interpolation (`{{ }}`) and Element Plus component props.
- **Input Validation**: Enforce strict client-side validation (required fields, trimmed strings, numeric `amount > 0`, reasonable max length/value limits).
- **Synthetic Data Only**: Use strictly fictional project names (e.g., "Project Apollo", "Studio Website Redesign") and fictional member aliases (e.g., "Member A", "Designer Lin"). NEVER include real personal data, company financials, API keys, or secrets.
- **Frontend vs. Backend Boundary**: Treat all client-side checks and UI states as UX helpers only; do not fake complex client-side auth logic.

## 4. AI Workflow & Execution Rules
- **One Step at a Time**: Implement ONLY what is requested in the current prompt. Do not proactively add extra pages, unrequested features, or unsolicited refactoring.
- **Keep Diffs Small & Clean**: Prefer minimal, readable code over over-engineered abstractions.
- **Verification Ready**: Ensure every interactive state (validation error, loading spinner, success feedback, simulated API error + retry recovery) is easily testable via the UI.