import User from "../../Models/UserModel.js"
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

const register = async (req, res) => {
    try {
        const { userName, userEmail, userPassword, userRole } = req.body
        if (!userName || !userEmail || !userPassword || !userRole) {
            return res.json({
                success: false,
                msg: "all fields are required"
            })
        }

        const existuser = await User.findOne({ userEmail })
        if (existuser) {
            return res.json({
                success: false,
                msg: "user already exists"
            })
        }

        const hashedPassword = await bcryptjs.hash(userPassword, 10)

        const createdUser = await User.create({
            userName,
            userEmail,
            userRole,
            userPassword: hashedPassword
        })

        if (createdUser) {
            return res.json({
                success: true,
                msg: "user registered successfully",
                userId: createdUser?._id
            })
        }

    } catch (error) {
        return res.json({
            success: false,
            msg: error.message
        })
    }
}

const login = async (req, res) => {
    try {
        const { userEmail, userPassword } = req.body
        if (!userEmail || !userPassword) {
            return res.json({
                success: false,
                msg: "all fields are required"
            })
        }

        const checkUser = await User.findOne({ userEmail })
        if (!checkUser) {
            return res.json({
                success: false,
                msg: "user does not exist"
            })
        }

        if (await bcryptjs.compare(userPassword, checkUser.userPassword)) {
            const accessToken = jwt.sign({
                _id: checkUser?._id,
                userName: checkUser?.userName,
                userEmail: checkUser?.userEmail,
                userRole: checkUser?.userRole
            },

                process.env.SECRET_KEY,

                {
                    expiresIn: "1h"
                }
            )
            return res.json({
                success: true,
                msg: "login successfully",
                user:{
                _id: checkUser?._id,
                userName: checkUser?.userName,
                userEmail: checkUser?.userEmail,
                userRole: checkUser?.userRole
            },
                accessToken
            })
        } else {
            return res.json({
                success: false,
                msg: "invalid password",
            })
        }


    } catch (error) {
        return res.json({
            success: false,
            msg: error.message
        })
    }
}


const checkAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.json({
      success: false,
      msg: "Token not found",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    jwt.verify(token, process.env.SECRET_KEY, (err, data) => {
      if (err) {
        return res.json({
          success: false,
          msg: "User not authenticated",
        });
      }
      return res.json({
        success: true,
        msg: "User authenticated",
        user: data,
      });
    });
  } catch (error) {
    console.log(error.message);
    return res.json({
      success: false,
      msg: "Internal server error",
    });
  }
};


export { register, login , checkAuth }