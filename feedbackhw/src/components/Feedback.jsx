
import { Component, useState} from "react";
// ClASS 

// export class Feedback extends Component { 
  
//     state = {
//         good: 0,
//         neutral: 0,
//         bad: 0
//     }
//     Good = () => {
//         this.setState((prevState) => ({
//             good: prevState.good + 1
//         })) }
//     Neutral = () => {
//         this.setState((prevState) => ({
//             neutral: prevState.neutral + 1
//         })) }
//     Bad = () => {
//         this.setState((prevState) => ({
//             bad: prevState.bad + 1
//         })) }

//     Total = () => {
//         return this.state.good + this.state.neutral + this.state.bad; 
//     }
    
//     PositiveFeedback = () => {
//         const total = this.Total();
//         if (total === 0) {
//             return 0;
//         }
//        return Math.round((this.state.good / total) * 100); 
//     }

//     render() {
//          const total = this.Total();
//         return (
//         <div>
//             <p>{'Please leave feedback'}</p>
//             <button onClick={this.Good}> Good</button>
//             <button onClick={this.Neutral}>Neutral</button>
//             <button onClick={this.Bad}>Bad</button>
           
//             <h2>{total === 0 ? 'No Feedbacks Yet' : 'Feadbacks :'}</h2>
//              <ul className={total === 0 ? 'hidden' : 'visible'}>
//                 <li>Good: {this.state.good}</li>
//                 <li>Neutral: {this.state.neutral}</li>
//                 <li>Bad: {this.state.bad}</li>

//                 <li>Total : { this.Total() }</li>
//                 <li>Positive feedback : {this.PositiveFeedback()}%</li>
//              </ul>
//         </div>
//         );
//     }
// }

// HOOK 

export function Feedback() {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const incrementGood = () => setGood(prev => prev + 1);
  const incrementNeutral = () => setNeutral(prev => prev + 1);
  const incrementBad = () => setBad(prev => prev + 1);

  const total = good + neutral + bad;

  const positiveFeedback = total === 0 ? 0 : Math.round((good / total) * 100);

  return (
    <div>
      <p>Please leave feedback</p>
      <button onClick={incrementGood}>Good</button>
      <button onClick={incrementNeutral}>Neutral</button>
      <button onClick={incrementBad}>Bad</button>
      <h2>{total === 0 ? 'No Feedbacks Yet' : 'Feedbacks :'}</h2>
      {total > 0 && (
        <ul>
          <li>Good: {good}</li>
          <li>Neutral: {neutral}</li>
          <li>Bad: {bad}</li>
          <li>Total: {total}</li>
          <li>Positive feedback: {positiveFeedback}%</li>
        </ul>
      )}
    </div>
  );
}