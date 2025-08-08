const authroute = require('express').Router();
const { registerUser, loginUser, logoutUser, verifyUser } = require('../controller/auth.controller');

// register  @POST
authroute.post('/register', registerUser);

// login  @POST
authroute.post('/login', loginUser);

// logout  @GET
authroute.get('/logout', logoutUser);

// verify  @GET
authroute.get('/verify', verifyUser);

module.exports = authroute;
