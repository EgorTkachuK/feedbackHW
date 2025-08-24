
import { Component } from "react";

export class Feedback extends Component { 
  
    state = {
        good: 0,
        neutral: 0,
        bad: 0
    }
    Good = () => {
        this.setState((prevState) => ({
            good: prevState.good + 1
        })) }
    Neutral = () => {
        this.setState((prevState) => ({
            neutral: prevState.neutral + 1
        })) }
    Bad = () => {
        this.setState((prevState) => ({
            bad: prevState.bad + 1
        })) }

    Total = () => {
        return this.state.good + this.state.neutral + this.state.bad; 
    }
    
    PositiveFeedback = () => {
        const total = this.Total();
        if (total === 0) {
            return 0;
        }
       return Math.round((this.state.good / total) * 100); 
    }

    render() {
         const total = this.Total();
        return (
        <div>
            <p>{'Please leave feedback'}</p>
            <button onClick={this.Good}> Good</button>
            <button onClick={this.Neutral}>Neutral</button>
            <button onClick={this.Bad}>Bad</button>
           
            <h2>{total === 0 ? 'No Feedbacks Yet' : 'Feadbacks :'}</h2>
             <ul className={total === 0 ? 'hidden' : 'visible'}>
                <li>Good: {this.state.good}</li>
                <li>Neutral: {this.state.neutral}</li>
                <li>Bad: {this.state.bad}</li>

                <li>Total : { this.Total() }</li>
                <li>Positive feedback : {this.PositiveFeedback()}%</li>
             </ul>
        </div>
        );
    }
}