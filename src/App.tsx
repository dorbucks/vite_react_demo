import { useState } from 'react';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex min-h-screen justify-center bg-white dark:bg-gray-800">
        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Dark Mode Demo</h1>

          <p className="mt-4 text-gray-600 dark:text-gray-300">
            This text changes color in dark mode
          </p>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-lg bg-blue-500 px-6 py-3 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
            >
              {darkMode ? 'Dark Mode - 🌙' : 'Light Mode - ☀️'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
