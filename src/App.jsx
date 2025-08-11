import { useState } from "react";
import axios from "axios";

function App() {

  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');

  async function handleClick() {
   const result = await axios.get('https://quotes-api-self.vercel.app/quote')
   if(result?.data) {
    const { quote, author } = result?.data;
    setQuote(quote);
    setAuthor(author)
   }
  }

  return <div style={{ minHeight: '100vh', backgroundColor: '#F4F4F4'}}>
    <h1 style={{ textAlign: 'center', padding: '10px' }}>Quote Generator</h1>
    <div style={{ width: '500px', backgroundColor: 'white', margin: '0px auto', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {quote && <p style={{ textAlign: 'center' }}>{quote}</p>}
      {!quote && <p style={{ textAlign: 'center' }}>Click the button to generate a quote...</p>}
      {author && <p style={{ textAlign: 'center', marginTop: '20px' }}>- {author}</p>}
      <button style={{ width: '120px', marginTop: '20px', border: '0', padding: '5px', backgroundColor: '#4CAF4F', color: 'white', borderRadius: '6px', cursor: 'pointer' }} onClick={handleClick}>Generate Quote</button>
    </div>
  </div>
}

export default App;
