import React, { Component } from 'react'
import Hello from './hello/Hello'
import Employee from './employeedata/Employee'
import Parent from './parent/Parent'
import Register from './registrationform/Register'

export default class App extends Component {
  render() {
    return (
      <div>
        <Hello></Hello>
        <br></br>
        <Employee></Employee>
        <br></br>
        <Parent></Parent>
        <br></br>
       <Register></Register>
      </div>
    )
  }
}
