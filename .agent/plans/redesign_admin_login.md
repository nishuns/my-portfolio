---
title: Redesign Admin Login Page
description: Update the Admin Login page to match the minimal and cool aesthetic of the Home page.
---

# User Story
As an admin, I want a login page that feels consistent with the rest of the portfolio's "cool" and minimal design, so that the experience is seamless and visually appealing.

# Implementation Plan

## Design Goals
- **Minimalism**: Remove unnecessary borders and heavy card backgrounds. Use whitespace effectively.
- **Consistency**: Adopt the dark theme, typography, and interactive elements (like `MouseTrail`) from the Home page.
- **"Cool" Factor**: Integrate the `MouseTrail` component and potentially subtle animations for the form.

## Proposed Changes

### `client/src/pages/AdminLogin.tsx`
- **Background**: Change to the dark background used in Home (`bg-[#1a1f2e]`) or a subtle gradient that matches the theme.
- **Interactivity**: Add the `<MouseTrail />` component.
- **Layout**:
    - Center the login form.
    - Remove the heavy `Card` styling in favor of a cleaner, more minimal look.
    - Use a glassmorphic effect or simple transparent background for the form container.
- **Typography**: Use the large, thin fonts seen in Home (e.g., `font-light`) for the heading.
- **Form Elements**:
    - Style inputs to be minimal (underline only or subtle border).
    - Style the button to match the "elevate" hover effects used in the app.
- **Navigation**: Add a simple "Back to Home" link/icon for easy navigation.

## Verification Plan
### Automated Tests
- Verify the page loads without errors.
- Verify the login functionality still works (mocking the API response if necessary, or just manual testing).

### Manual Verification
- Open `/admin` (or wherever `AdminLogin` is routed, likely `/admin/login`).
- Check visual alignment with the Home page.
- Ensure `MouseTrail` is working.
- Test the login form submission.
