import React from 'react'
import { useState } from 'react';

export default function Employee() {
     const [employees, setEmployees] = useState([{
    'name': 'varshini',
    'salary': 1000
  }, {
    'name': 'harshitha',
    'salary': 2000
  },{
    'name':'nutikasri',
    salary:4000
  }
]);
  return (
     <div>
      <h2>Employee Data</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr >
              <td>{emp.name}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
