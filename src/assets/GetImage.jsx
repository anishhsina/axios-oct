import axios from 'axios';
import React, { useEffect, useState } from 'react'

const GetImage = () => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLodaing] = useState(true)
    const [showLoading, setShowLoading] = useState("Loading...");

    const fetchImage = async () => {
        try {
            setError(null);
            setLodaing(true);
            setShowLoading("Image fetching...")
            const response = axios.get("https://boringapi.com/api/v1/photos/");
            setData((await response).data.photos)
            setShowLoading("Fetched image sucessfully");
        } catch (error) {
            setError("Error fetching data");
            setShowLoading("Failed to fetch data")
        }
        finally{
            setLodaing(false)
        }
    }

    useEffect(()=>{
        fetchImage();
    }, [])
  return (
    <div style={{textAlign: "center", padding: "20px"}}>
        <p>{showLoading}</p>

        {loading && <p>Loading ...</p>}
        {error && <p style={{color: "red"}}>{error}</p>}
        {data && (
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr)",
                gap: "20px",
                marginTop: "20px"
            }}>
                {data.map(photo => (
                    <div key={photo.id} style={{
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        padding: "10px",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
                    }}>
                        <img 
                            src={photo.url}
                            alt={photo.title}
                            style={{
                                width: "100%",
                                height: "200px",
                                objectFit: "cover",
                                borderRadius: "8px"
                            }}
                        />
                        <h3 style={{fontSize: "16px", margin: "10px 0"}}>{photo.title}</h3>
                        <p style={{fontSize: "14px", color: "#555"}} >
                            {photo.description.slice(0,80)}...
                        </p>

                    </div>
                ))}

            </div>
        )}
    </div>
  )
}

export default GetImage