import React, { Component } from 'react'

export class Classco extends Component {
  render() {
    return (
      <div>
        <h1>{this.data.count}</h1>
      </div>
    )
  }
  constructor(data){
    super(data);
    this.data={
        count:10
    }
  }
}


export default Classco
