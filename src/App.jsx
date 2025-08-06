import { useState } from 'react';

function App() {
  const [length, setLength] = useState(12);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState('');

  const passwordGenerator = () => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    if (numberAllowed) str += '0123456789';
    if (characterAllowed) str += '!@#$%^&*';

    for (let i = 1; i <= parseInt(length); i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800 px-4">
      <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl shadow-2xl p-8 max-w-lg w-full text-white">
        
        <h1 className="text-4xl font-bold text-center mb-2" img alt="change.webp">Password Generator</h1>
        <p className="text-center mb-6 text-lg opacity-80">Create a strong and secure password</p>

        <div className="flex flex-col gap-4">
          {/* Length Slider */}
          <div className="flex flex-col">
            <label className="mb-1 font-semibold">Password Length: <span className="text-yellow-400">{length}</span></label>
            <input
              type="range"
              min={6}
              max={16}
              value={length}
              className="accent-purple-500 cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          {/* Checkboxes */}
          <div className="flex justify-between gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="accent-purple-500 w-5 h-5"
                onChange={(e) => setNumberAllowed(e.target.checked)}
              />
              <span>Include Numbers</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="accent-purple-500 w-5 h-5"
                onChange={(e) => setCharacterAllowed(e.target.checked)}
              />
              <span>Include Symbols</span>
            </label>
          </div>

          {/* Generate Button */}
          <button
            onClick={passwordGenerator}
            className="mt-4 w-full bg-purple-600 hover:bg-purple-700 transition text-white font-bold py-2 px-4 rounded-lg"
          >
            Generate Password
          </button>

          {/* Password Output */}
          {password && (
            <div className="mt-4 p-4 bg-black bg-opacity-30 rounded-lg break-words text-center text-xl font-mono border border-purple-500">
              {password}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
