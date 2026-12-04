const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const AsignaturaSchema = new Schema({
  nombre: {
    type: String,
    required: true
  },
  planEstudios: {
    type: String
  },
  cuatrimestre: {
    type: Number
  },
  curso: {
    type: Number
  },
  software: {
    type: Array
  }
});


AsignaturaSchema.methods.findAll = async function () {
  return await mongoose.model('asignatura').find();
};

AsignaturaSchema.methods.insert = async function () {
  //await this.save();
  await this.save()
    .then(res => {
      console.log("saved: " + res);
    }).catch(err => {
      console.log(err)
    });
};

AsignaturaSchema.methods.update = async (id, asignatura) => {
  await mongoose.model('asignatura').updateOne({ _id: id }, asignatura)
    .then(res => {
      console.log("saved: " + res);
    }).catch(err => {
      console.log(err)
    });
};

AsignaturaSchema.methods.delete = async function (id) {
  await mongoose.model('asignatura').deleteOne({ _id: id })
    .then(res => {
      console.log("delete: " + res);
    }).catch(err => {
      console.log(err)
    });

};

AsignaturaSchema.methods.findById = async function (id) {
  return await mongoose.model('asignatura').findById(id);
};

AsignaturaSchema.methods.findSearch = async function (search) {
  const filter = search ? { nombre: new RegExp(search, 'i') } : {};
  return await mongoose.model('asignatura').find(filter);
};

module.exports = mongoose.model('asignatura', AsignaturaSchema);
