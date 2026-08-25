let animales = [
    {id: 1, nombre: "Juguito", raza: "gato", edad: 3, adoptado: false},
    {id: 2, nombre: "Oso", raza: "perro", edad: 7, adoptado: true},
    {id: 3, nombre: "Tonka", raza: "gato", edad: 6, adoptado: false}
];


const obtenerAnimal = (req, res) =>{
    res.json(animales);
};


const obtenerAnimalPorId = (req, res) => {

    const id = parseInt(req.params.id);
    const animal = animales.find((b) => b.id === id);

    if(!animal){
        return res.status(404).json({ mensaje: "Animal no encontrado" });
    }

    res.json(animal);
};




const crearAnimal = (req, res) =>{
    const { nombre, raza, edad, adoptado} = req.body;

    if(!nombre || !raza){

        return res.status(400).json({ mensaje : "Nombre y raza son obligatorios" });
    }

    const nuevoAnimal = {
        id: animales.length > 0 ? animales[animales.length - 1].id + 1 : 1,
        nombre,
        raza,
        edad : edad ?? null,
        adoptado: adoptado ?? false
    };

    animales.push(nuevoAnimal);
    res.status(201).json(nuevoAnimal);
};



const actualizarAnimal = (req, res) => {

    const id = parseInt(req.params.id);
    const { nombre, raza, edad, adoptado } = req.body;

    const index = animales.findIndex((b) => b.id === id);

    if (index === -1){
        return res.status(404).json({mensaje: "Animal no encontrado"});
    }

    animales[index] = {

        ...animales[index],
        nombre: nombre || animales [index].nombre,
        raza: raza || animales[index].raza,
        edad: edad || animales[index].edad,
        adoptado: adoptado ?? animales[index].adoptado
    }

    res.json(animales[index]);
};


const eliminarAnimal = (req, res) => {

    const id = parseInt(req.params.id);
    const index = animales.findIndex((b) => b.id === id);
    if (index === -1){
        return res.status(404).json({ mensaje : "Animal no encontrado" });
    }

    animales = animales.filter((b) => b.id !== id);
    res.json ({ mensaje: "Animal eliminado correctamente" });
};


module.exports = { obtenerAnimal, obtenerAnimalPorId, crearAnimal, actualizarAnimal, eliminarAnimal};
