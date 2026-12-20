const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },
    hashedPassword: {
      type: String,
      required: true
    },
    role: {
      type: String,
      required: true,
      enum: ['admin', 'user'],
      default: 'user'
    },
    cpr: {
      type: String,
      required: true,
      unique: true,
      minLength: [9, "cpr number must be exactly 9 characters"],
      maxLength: [9, "cpr number must be exactly 9 characters"],
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    /*     verified: {
          type: Boolean,
          default: false
        }, */
    suspended: {
      type: Boolean,
      default: false
    },
  },
  { timestamps: true },
);

userSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    delete returnedObject.hashedPassword;
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
