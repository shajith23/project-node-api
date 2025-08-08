const { StatusCodes } = require('http-status-codes');
const UserModel = require('../model/user.model');

// register
const registerUser = async (req, res) => {
    try {
        let { name, email, mobile, password } = req.body;

        // verify the email and mobile is registered or not 
        let emailExists = await UserModel.findOne({ email });
        if (emailExists)
            return res.status(StatusCodes.CONFLICT).json({ message: "Email already exists" });

        let mobileExists = await UserModel.findOne({ mobile });
        if (mobileExists)
            return res.status(StatusCodes.CONFLICT).json({ message: "Mobile already exists" });

        // hash the password
        const hashPass = await UserModel.hashPassword(password);

        let newUser = await UserModel.create({
            name,
            email,
            mobile,
            password: hashPass
        });

        res.status(StatusCodes.CREATED).json({ msg: "user registered successfully", user: newUser });
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: err.message });
    }
};

// login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email });
        if (!user) return res.status(StatusCodes.NOT_FOUND).json({ message: "User not found" });

        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid credentials" });

        const token = await user.generateAuthToken();
        res.status(StatusCodes.OK).json({ msg: "login successful", token });
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: err.message });
    }
};

// logout
const logoutUser = async (req, res) => {
    try {
        res.status(StatusCodes.OK).json({ msg: "logout successful" });
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: err.message });
    }
};

// verify user token
const verifyUser = async (req, res) => {
    try {
        res.json({ msg: "verify user", user: req.user });
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: err.message });
    }
};

// export the functions
module.exports = { registerUser, loginUser, logoutUser, verifyUser };
