import{ useState, useEffect } from 'react'



function Autocounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((Count) => Count + 1);
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
        <h1 style={{fontWeight:'bolder',color:'brown'}}>Auto counter</h1>
        <h2 style={{fontSize:'90px',fontWeight:'bold'}}>Count:{count}</h2>
    
      
    </div>
  )
}

export default Autocounter
