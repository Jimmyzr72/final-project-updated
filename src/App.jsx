import { useState } from 'react';

import Header from './components/header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: '10000',
    annualInvestment: '300',
    expectedReturn: '5.5',
    duration: '12',
  });

  // A duration below 1 year can't produce any results
  const inputIsValid = Number(userInput.duration) >= 1;

  function handleChange(id, newValue) {
    setUserInput((prevInput) => ({ ...prevInput, [id]: newValue }));
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {inputIsValid ? (
        <Results input={userInput} />
      ) : (
        <p className="center">Please enter a duration of at least 1 year.</p>
      )}
    </>
  );
}

export default App;