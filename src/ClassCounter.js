import React from 'react';

class ClassCounter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => this.setState({ count: this.state.count + 1 });

  decrement = () => {
    if (this.state.count > 0) {
      this.setState({ count: this.state.count - 1 });
    }
  };

  render() {
    return (
      <div className="counter-box">
        <h2>Class Component</h2>
        <button onClick={this.increment}>+</button>
        <span className="count">{this.state.count}</span>
        <button onClick={this.decrement} disabled={this.state.count === 0}>-</button>
      </div>
    );
  }
}

export default ClassCounter;
