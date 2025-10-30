const User = require ("../models/user.models")

const createUser = async (userData) => {
    return await User.create(userData);
};

const getUserById = async (id) => {
    return await User.findById(id);
};

const getUserByEmail = async (email) => {
    return await User.findOne({ email});
};

const getAllUsers = async () => {
    return await User.find({});
};
const updateUserBeta = async ({userData, userId}) =>{
    const user  = await getUserById(userId);

    user .updateOne(userData)

    // user.findByIdAnupdate(userId, userData);
}
const updateUser = async (identifier, updateData) =>{
    return await User.findOneAndUpdate(
        {
            $or: [{_id: identifier }, {email: identifier}],
        },
        updateData,
        { new: true}
    );
};


module.exports ={
    createUser,
    updateUserBeta,
    getAllUsers,
    getUserById,
    updateUser,
    getUserByEmail,
};