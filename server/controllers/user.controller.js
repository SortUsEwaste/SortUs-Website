import { User } from "../models/user.model.js";

/*
 * @function   : getAllUsers
 * @description: Returns the All the Users; (All Types)
 */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      status: "success",
      results: users.length,
      users: users,
    });
  } catch (error) {
    next(error);
  }
};

/*
 * @function    : getUserByEmail
 * @parameters  : email
 * @description : Returns the Users By the Email Id;
 */
export const getUserByEmail = async (req, res) => {
  const { email } = req.params;
  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    res.status(200).json({
      status: "success",
      user,
    });
  } catch (error) {
    res.status(501).json({
      message: "Get Users By Email Failed",
      status: "false",
      error,
    });
  }
};

/*
 * @function    : updateUser
 * @parameters  : email
 * @description : Returns the Users Updated;
 */
export const updateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { fullName, contactNo, email, address, landmark, pincode, state, city } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        fullName,
        contactNo,
        email,
        address,
        landmark,
        state,
        city,
        pincode
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "Profile updated", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Failed to update profile", error });
  }
}