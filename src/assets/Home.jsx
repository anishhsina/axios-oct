import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Home = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showLoading, setShowLoading] = useState("Loading...")

  const dataFetch = async () => {
    try {
      setLoading(true)
      setError(null)
      setShowLoading("Fetching data...")
      const response = await axios.get("https://jsonplaceholder.typicode.com/users")
      setData(response.data)
      setShowLoading("Fetched data successfully")
    } catch (error) {
      setError("Error fetching data")
      setShowLoading("Failed to fetch data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    dataFetch()
  }, [])

  return (
    <div>
      <p>{showLoading}</p>
      {loading && <p>Loading..</p>}
      {error && <p>{error}</p>}
      {data && (
        <table style={{margin:"2px", border:"1px solid gray", padding:"10px"}}>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>city</th>
            </tr>
                {data.map(user => (
                        <tr style={{border:"1px solid black"}}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.address.city}</td>
                        </tr>
          ))}
          </table>
      )}
      <button onClick={dataFetch}>Reload Data</button>
    </div>
  )
}

export default Home
