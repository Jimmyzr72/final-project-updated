import { calculateInvestmentResults, formatter } from '../util/investment.js';

export default function Results({ input }) {
  // Inputs are stored as text, so convert them to numbers before doing math
  const initialInvestment = Number(input.initialInvestment);
  const results = calculateInvestmentResults({
    initialInvestment,
    annualInvestment: Number(input.annualInvestment),
    expectedReturn: Number(input.expectedReturn),
    duration: Number(input.duration),
  });

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {results.map((yearData) => {
          const totalInterest =
            yearData.valueEndOfYear -
            yearData.annualInvestment * yearData.year -
            initialInvestment;
          const investedCapital = yearData.valueEndOfYear - totalInterest;

          return (
            <tr key={yearData.year}>
              <td>{yearData.year}</td>
              <td>{formatter.format(yearData.valueEndOfYear)}</td>
              <td>{formatter.format(yearData.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(investedCapital)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}