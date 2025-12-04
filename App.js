import React, { useEffect, useState } from 'react';

function App() {
  const [msg, setMsg] = useState('Loading...');

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => setMsg(data.msg))
      .catch(() => setMsg('Could not reach server'));
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 24 }}>
      <h1>My MERN App (Render)</h1>
      <p>Server says: <strong>{msg}</strong></p>
    </div>
  );
}

export default App;