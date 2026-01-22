const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// установка схемы
const productScheme = new Schema({
  image: String,
  price: Number,
  sold: Number,
  stock: Number,
  title: String,
},
{
    toJSON: {
      transform: function (doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  },
);
// определяем модель User
const Product = mongoose.model("Product", productScheme);



module.exports = Product;
