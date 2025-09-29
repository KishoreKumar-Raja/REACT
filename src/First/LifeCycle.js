import React, { Component } from 'react'

export class LifeCycle extends Component {
    constructor(){
        super();
        this.state={
            value:0
        }
    }
    componentDidMount(){
        console.log("React Component Initialized");
    }
    componentDidUpdate(){
        console.log("State Value update",this.state.value);
    }
    componentWillUnmount(){
        console.log("Remove The Dom");
    }
  render() {
    return (
      <div>
        <p>{this.state.value}</p>
        <button onClick={()=>this.setState({value:this.state.value+1})}>Increment</button>
      </div>
    )
  }
}

export default LifeCycle
