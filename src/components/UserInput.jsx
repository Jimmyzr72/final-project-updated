export default function UserInput({ userInput, onChange }) {
    function renderInput(id, label) {
      return (
        <p>
          <label htmlFor={id}>{label}</label>
          <input
            id={id}
            type="number"
            required
            value={userInput[id]}
            onChange={(event) => onChange(id, event.target.value)}
          />
        </p>
      );
    }
  
    return (
      <section id="user-input">
        <div className="input-group">
          {renderInput('initialInvestment', 'Initial investment')}
          {renderInput('annualInvestment', 'Annual investment')}
        </div>
        <div className="input-group">
          {renderInput('expectedReturn', 'Expected return')}
          {renderInput('duration', 'Duration')}
        </div>
      </section>
    );
  }