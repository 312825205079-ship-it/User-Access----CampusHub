# CampusHub T2 — Onboarding and role flows

Independent project for the T2 assignment. This demonstration belongs alongside the other five task repositories and the complete CampusHub project.

## Run locally

Install Node.js 20 or newer, then run

    npm install
    npm test
    npm start

Open http://localhost:3000.

## Demonstration

Enter a display name, choose Student or Mentor, and continue. End the demo session to switch roles.

## Implementation

public/model.js validates the name and role. public/app.js shows onboarding and the selected dashboard.

## Build

Run npm run build to create dist/. Run npm run start:production to serve the built assets with the task server.

## Scope and limitations

This is a local role-flow demonstration. It does not create accounts or authenticate users. The complete CampusHub project contains its account flow.

GitHub Actions runs the tests and build on pushes. The source is independent of the other task repositories.
