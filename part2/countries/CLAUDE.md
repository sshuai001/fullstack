# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server with HMR
npm run build    # Production build
npm run lint     # Run ESLint on all files
npm run preview  # Preview production build locally
```

## Architecture

This is a simple React 19 application for searching and displaying country information, built with Vite.

### Technology Stack

- **React 19** with hooks (useState, useEffect)
- **Vite** for build tooling and dev server
- **Axios** for HTTP requests
- **REST Countries API** (https://studies.cs.helsinki.fi/restcountries/) as the data source

### Code Organization

- `src/main.jsx` - Application entry point
- `src/App.jsx` - Single main component containing all UI logic
- `src/services/countries.js` - API service layer with `getAll()` and `getByName()` functions

### State Management Pattern

The app uses a single-component architecture with multiple useState hooks:

- `country` - Search input value
- `allCountries` - Full list fetched from API
- `filteredCountries` - Filtered results based on search
- `selectedCountry` - Country detail view (null when showing list)
- `error` - Network error messages

### Data Flow

1. On mount, `useEffect` fetches all countries via `countries.getAll()`
2. Search input triggers filtering of `allCountries` into `filteredCountries`
3. Clicking "show" sets `selectedCountry`, switching to detail view
4. "back" button resets `selectedCountry` to null

### Component Behavior

- Shows "too many matches" warning when results > 10
- Only displays country list when 1-10 matches
- Displays country details (capital, area, languages, flag) when selected
- Handles network errors with red error message

### Service Layer

The `countries` service encapsulates API calls using Axios with a promise-based interface. Base URL points to the Helsinki University REST Countries API.

### ESLint Configuration

- Uses modern flat config format
- React-specific rules via eslint-plugin-react-hooks and eslint-plugin-react-refresh
- Ignores `dist` directory
- Custom `no-unused-vars` rule ignores constants starting with uppercase letters
