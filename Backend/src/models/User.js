// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//   },
//   email: {
//     type: String,
//     unique: true,
//     required: true,
//   },
//   password: {
//     type: String,
//     required: function () {
//       // password required only if provider is not google
//       return !this.provider;
//     },
//   },
//   provider: {
//     type: String,
//     default: "local",
//   },
//   salary: {
//     type: Number,
//     default: 0,
//   },
// });

// const User = mongoose.model("User", userSchema);
// export default User;







import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  password: {
    type: String,
    required: function () {
      if(!this.provider){
        return true;
      }
    },
  },
  provider: {
    type: String,
    default: "local",
  },
  salary: {
    type: Number,
    default: 0,
  },
  // verified: {
  //   type:Boolean,
  //   default:false,
  // },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
});

const User = mongoose.model("User", userSchema);
export default User;
