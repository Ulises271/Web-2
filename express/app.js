const express = require('express');

const app = express();
const port = 3026;
app.listen(port,()=>{
    console.log(`server : http://localhost:${port}`);
});

app.get('/', (req, res) => {
  res.end('Hola mundo');
});
