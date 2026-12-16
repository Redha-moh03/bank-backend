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
      type: Number,
      required: true,
      unique: true,
      max: 999999999,
      min: 100000000
    },
    codeHash: String,
    codeExpires: Date,
    newEmail: String,
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    verified: {
      type: Boolean,
      default: false
    },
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
    delete returnedObject.codeHash;
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
