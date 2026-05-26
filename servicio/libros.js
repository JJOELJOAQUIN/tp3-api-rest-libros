import Libro from '../modelo/Libro.js'
import ModeloMem from '../modelo/DAO/librosMem.js'

class Servicio {
    #modelo = null

    constructor() {
        this.#modelo = new ModeloMem()
    }

    obtenerLibros = async () => {
        const libros = await this.#modelo.obtenerLibros()
        return libros
    }

    obtenerLibroPorId = async id => {
        const libro = await this.#modelo.obtenerLibroPorId(id)
        return libro
    }

    guardarLibro = async libro => {
        const libroModel = new Libro(libro)
        libroModel.validar()

        const libroGuardado = await this.#modelo.guardarLibro(libroModel.get())
        return libroGuardado
    }

    actualizarLibro = async (id, libro) => {
        const libroModel = new Libro(libro)
        libroModel.validar()

        const libroActualizado = await this.#modelo.actualizarLibro(id, libroModel.get())
        return libroActualizado
    }

    borrarLibro = async id => {
        const libroEliminado = await this.#modelo.borrarLibro(id)
        return libroEliminado
    }
}

export default Servicio
