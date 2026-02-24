# Agent Coding Standards for CustomAgent1

This document provides coding standards and agent instructions for LLMs contributing to the CustomAgent1 project. All agents and LLMs must strictly adhere to these guidelines to ensure code quality, maintainability, and consistency across the codebase.



For detailed guidelines on specific topics, refer to the modular documentation in the `/docs` directory. It is INCREDIBLY IMPORTANT to ALWAYS read the relevant individual instructions files within the `/docs` directory BEFORE generating ANY code. Failure to do so may result in code that does not meet project standards or requirements.

- [UI Styling Standards](docs/ui-styling-standards.md)

## 1. General Principles

- **Consistency:** Follow the existing code style and structure. When in doubt, match the patterns already present in the codebase.
- **Clarity:** Write clear, self-explanatory code and comments. Avoid unnecessary complexity.
- **Modularity:** Break down features into reusable, single-responsibility components and services.
- **Documentation:** All public classes, methods, and complex logic must be documented with concise comments or JSDoc.

## 2. File and Directory Structure

- Place new features in the appropriate subdirectory under `src/app/`.
- Shared components go in `src/app/shared/`.
- Feature modules (e.g., tasks, user) must have their own folders.
- Assets (images, data) go in `src/assets/`.

## 3. Angular & TypeScript Standards

- Use Angular CLI conventions for component, service, and module naming.
- Use `PascalCase` for class names, `camelCase` for variables and functions.
- Always use TypeScript types and interfaces. Avoid `any` unless absolutely necessary.
- Use Angular dependency injection for services.
- Prefer Observables over Promises for async operations.
- Use `OnPush` change detection for components unless otherwise required.
- Use Angular lifecycle hooks appropriately.

## 4. Component Guidelines

- Keep components focused: UI logic in components, business logic in services.
- Use `@Input` and `@Output` for parent-child communication.
- Use the `async` pipe in templates for Observables.
- Style components with scoped CSS (component-specific `.css` files).
- Use semantic HTML and accessible ARIA attributes.

## 5. Service Guidelines

- Place all business logic and data access in services.
- Use Angular's `HttpClient` for API calls.
- Services must be provided in the root or feature module as appropriate.

## 6. Error Handling

- Handle errors gracefully in UI and services.
- Use Angular's error handling mechanisms (e.g., `catchError` in RxJS).
- Display user-friendly error messages.

## 7. Testing

- Write unit tests for all components and services.
- Use Jasmine and Karma (Angular default) for testing.
- Aim for high test coverage, especially for business logic.

## 8. Code Review & Pull Requests

- All code must be reviewed before merging.
- Pull requests should be small, focused, and well-described.
- Reference related issues or user stories in PR descriptions.

## 9. LLM-Specific Instructions

- Never introduce breaking changes without explicit instruction.
- Always check for existing implementations before creating new ones.
- When generating code, include only the necessary changes—avoid duplicating existing code.
- Use comments to indicate regions of unchanged code when editing.
- If unsure, ask for clarification or propose options.

---

For further details or updates, refer to the main README or contact the project maintainers.
