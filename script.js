// import express from 'express'
const express = require('express')
const app = express()


app.use( express.json() ) // built-in middleware to parse JSON bodies
app.use( express.urlencoded( { extended: true } ) ) // built-in middleware to parse URL-encoded bodies

app.use( (req, res, next) => {
  console.log('middleware running...');
  next() // to move to the next middleware or route
} ); // middleware - function that runs between request and response, it will run first before any route is created 

//creating routes
app.get('/', (req, res) => {
  res.send('Hello World')
})


app.get('/about', (req, res) => {
  res.send('its About Page')
})

app.get('/contact', (req, res, next) => {
  return next(new Error('This is a forced error.')) // will go to backend - console
})

//error handling route
// app.use( (req, res) => {
//   res.status(404).send('404 Not Found')
// }); // 404 page - if no route matches, this will run

app.use( (req, res, next) => {
  console.log(err.stack);
  res.status(500).send('Something broke!')
}); // error handling middleware .. will go to frontend if any error occurs in the server

//listening to server
app.listen(3000)