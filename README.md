# CSS Generator

A browser-based tool for creating CSS styles visually and generating ready-to-use CSS or Tailwind CSS code. Customize styles using interactive controls, preview the results in real time, and copy the generated code directly into your project.

## Features

- **Gradient Generator:** Create linear gradients, adjust angles, and add, edit, or remove color stops.
- **Box Shadow Generator:** Customize shadow layers, offsets, blur, spread, color, opacity, and inset shadows.
- **Border Radius Generator:** Set a uniform border radius or customize each corner independently.
- **Live Preview:** See your styles update as you adjust the controls.
- **Multiple Output Formats:** Switch between standard CSS and Tailwind CSS.
- **Copy to Clipboard:** Copy generated code with one click.
- **Theme Support:** Includes light and dark theme styling.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide React](https://lucide.dev/)
- [Oxlint](https://oxc.rs/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/bardia-asd/css-generator.git
   ```

2. Navigate to the project directory:

   ```bash
   cd css-generator
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Build the application for production. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run Oxlint. |

## How to Use

1. Choose a generator: Gradient, Shadow, or Radius.
2. Adjust the available controls to customize your style.
3. View the changes in the live preview.
4. Select **CSS** or **Tailwind** in the output panel.
5. Click **Copy to clipboard** to copy the generated code.
6. Paste the code into your project.

## Project Structure

```text
src/
├── components/   # Shared layout and UI components
├── generators/   # CSS and Tailwind generation logic
├── hooks/        # Reusable React hooks
├── page/
│   ├── gradient/ # Gradient generator
│   ├── shadow/   # Box shadow generator
│   └── radius/   # Border radius generator
├── routes/       # Application routes
├── App.jsx
└── main.jsx
```

## License

No license has been specified for this repository yet.
