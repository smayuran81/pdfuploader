import React from 'react'

const data = [
  { name: 'Alice', age: 25, city: 'London' },
  { name: 'Bob', age: 30, city: 'Paris' },
  { name: 'Charlie', age: 28, city: 'Berlin' }
]

function Table() {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th><th>Age</th><th>City</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx}>
            <td>{row.name}</td>
            <td>{row.age}</td>
            <td>{row.city}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default Table