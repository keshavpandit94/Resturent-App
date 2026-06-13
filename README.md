# ResturentApp

A React Native restaurant ordering mobile app built with Expo Router.

## Project Overview

`ResturentApp` is a cross-platform Expo application for browsing restaurant menu items, managing a shopping cart, completing checkout, and handling user profile and delivery information.

Key features:
- Home feed with featured restaurant items
- Menu browsing and item details
- Cart and order preview
- Checkout and payment selection
- User authentication (login/signup)
- Profile editing and saved address management
- Bottom-tab navigation for Home, Menu, Cart, Order, and Profile

## Technology Stack

- Expo / React Native
- Expo Router for file-based navigation
- TypeScript
- React Navigation bottom tabs
- Expo-managed workflow with web support

## Folder Structure

- `app/` - main application routes and screens
  - `Auth/` - authentication flow (`Login`, `Signup`, `Main`)
  - `(tabs)/` - tabbed navigation screens (`Home`, `Menu`, `Cart`, `Order`, `Profile`)
  - `CheckoutPayment.tsx` - checkout and payment flow
  - `FoodDetails.tsx` - item detail screen
  - `OrderPreview.tsx` - review order before payment
  - `PaymentMethods.tsx` - choose payment options
  - `SavedAddresses.tsx` - manage delivery addresses
  - `EditProfile.tsx` - user profile editing
- `components/` - reusable UI components (`FeaturedCard`, `MenuCard`)
- `context/` - app state providers (`CartContext`, `OrderContext`, `ColorContext`)
- `constants/` - theme and design constants
- `providers/` - shared provider composition (`app-providers.tsx`)
- `hooks/` - custom hooks if needed
- `assets/` - images and app icons
- `scripts/` - development utilities (`reset-project.js`)

## Running the App

Install dependencies:

```bash
npm install
```

Start Expo:

```bash
npm start
```

Launch on one of the supported targets:

```bash
npm run android
npm run ios
npm run web
```

## Configuration

The app is configured in `app.json` with Expo settings including app name, icon, splash screen, and web output.

## Development Notes

- Uses Expo SDK `~54.0.33`
- React Native `0.81.5`
- Uses TypeScript for type safety
- The router is file-based, so screen files in `app/` map directly to navigation routes

## Useful Scripts

- `npm start` — launch Expo Dev Tools
- `npm run android` — open Android simulator/device
- `npm run ios` — open iOS simulator/device
- `npm run web` — run the web version
- `npm run lint` — run Expo linting
- `npm run reset-project` — reset starter project files

## Notes

This project is private and built for restaurant ordering UI with a strong focus on mobile-first navigation and checkout flow.
