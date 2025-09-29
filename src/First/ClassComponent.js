import React, { Component } from 'react'

export class ClassComponent extends Component {
    constructor(){
        super();
        this.state={
            count:0
        }
    }
    HanldeIncrement=()=>{
        this.setState({count:this.state.count+1})
    }
  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>
        <button onClick={this.HanldeIncrement}>Incremenet</button>
      </div>
    )
  }
}

export default ClassComponent
