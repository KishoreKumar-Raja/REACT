import React from 'react'

const Environment = () => {
    const api=process.env.REACT_APP_API_KEY;
    const authApi=process.env.REACT_APP_AUTH_API_KEY;
    const theme=process.env.REACT_APP_THEME;
  return (
    <div style={
        theme=="dark"
        ? { backgroundColor :"red"}
        : { backgroundColor :"yellow"}
    }>
        <p>{api}</p>
        <p>{authApi}</p>
    </div>
  )
}

export default Environment
