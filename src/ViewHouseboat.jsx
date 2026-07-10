import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import axios from 'axios'

const View = () => {
  const [data, changeData] = useState([])

  const fetchData = () => {
    axios
      .get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/houseboat.json")
      .then((response) => {
        changeData(response.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <NavBar />

      <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <h2 className="text-center mb-4">View Houseboats</h2>

            <div className="row g-3">
              {data.map((value, index) => {
                return (
                  <div
                    
                    className="col-12 col-sm-6 col-md-6 col-lg-4 col-xl-3 col-xxl-3"
                  >
                    <div className="card h-100 shadow">

                      <img
                        src={value.image}
                        className="card-img-top"
                        alt={value.boatName}
                        height="220"
                      />

                      <div className="card-body">
                        <h5 className="card-title">
                          {value.boatName}
                        </h5>

                        <p className="card-text">
                          <strong>Category:</strong> {value.category}
                        </p>

                        <p className="card-text">
                          <strong>Bedrooms:</strong> {value.bedrooms}
                        </p>

                        <p className="card-text">
                          <strong>Capacity:</strong> {value.capacity}
                        </p>

                        <p className="card-text">
                          <strong>Price Per Night:</strong> ₹{value.pricePerNight}
                        </p>

                        <p className="card-text">
                          <strong>Route:</strong> {value.route}
                        </p>

                        <button className="btn btn-primary">
                          View Details
                        </button>
                      </div>

                    </div>
                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default View