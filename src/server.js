import express from 'express';
import movieRoutes from './routes/movieRoutes.js';

const app = express();

app.use('/movies', movieRoutes);//localhost:8080/movies/hello

const PORT = 8080;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
