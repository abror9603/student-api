const { Schema, model } = require("mongoose");

const Student = new Schema({
  firstname: {
    type: String,
    require: true,
  },
  lastname: {
    type: String,
    require: true,
  },
  age: {type: Number},
  phone: { type: String },
  from: {type: String},
  course: {type: Number}
},
{
    timestamps: true
});


module.exports = model("Student", Student)
