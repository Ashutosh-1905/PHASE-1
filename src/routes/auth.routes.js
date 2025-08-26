const express = require("express");

const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

const router = express.Router();


router.post("/register", async (req, res) => {
    const { username, fullName: { firstName, lastName }, email, password } = req.body;

    const isUserExits = await userModel.findOne({
        $or: [
            { username: username },
            { email: email }
        ]
    });

    if (isUserExits) {
        return res.status(422).json({
            message:"User already exists"
        })
    };

    const user = await userModel.create({
        username,
        email,
        password,
        fullName: {
            firstName,
            lastName
        }
    });


    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET);


    router.post("/random", async (req, re) => {
        const { token } = req.body
        
        if (!token) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        };

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            const user = await userModel.findById(decoded.id);

            return res.status(200).json({
                message: "Success",
                user: {
                    _id: user._id,
                    username: user.username,
                    email: user.email,
                    fullName: user.fullName
                }
            })
        } catch (err) {
            return res.status(401).json({
                message:"Unauthorized"
            })
        }
    })
});

module.exports = router;
