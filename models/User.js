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
      required,
      enum: ['admin', 'user'],
      default: 'user'
    },
    cpr: {
      type: Number,
      required,
      unique: true,
      max: 9,
      min: 9
    },
    email: {
      type: String,
      required,
      unique: true,
      trim: true,
    }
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
