const express = require("express");
const authRouter = express.Router();
const jwt = require("jsonwebtoken");

const getJWT = async function () {
  const userId = "SomeRandomeID";
  const token = await jwt.sign({ _id: userId }, "CaseStudy@123", {
    expiresIn: "1d",
  });

  return token;
};

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    const token = await getJWT();

    const usersList = [
      {
        email: "abc@gmail.com",
        password: "abc",
        role: "manager",
      },
    ];

    const isUserValid = usersList.filter(
      (item) => item.email === emailId && item.password === password,
    );

    if (isUserValid?.length) {
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
      res.status(200).json({
        message: "Login Successfull!",
        data: isUserValid[0],
        error: null,
      });
    } else {
      throw new Error("Invalid credentials");
    }
  } catch (err) {
    res.status(400).send({
      error: err?.message,
      data: null,
    });
  }
});

module.exports = authRouter;
