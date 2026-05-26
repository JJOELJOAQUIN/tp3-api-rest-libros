import Servicio from '../servicio/libros.js'

class Controlador {
    #servicio = null

    constructor() {
        this.#servicio = new Servicio()
    }

    obtenerLibros = async (req, res) => {
        try {
            const libros = await this.#servicio.obtenerLibros()
            res.json(libros)
        }
        catch (error) {
            res.status(500).json({ url: req.url, method: req.method, error: error.message })
        }
    }

    obtenerLibroPorId = async (req, res) => {
        try {
            const { id } = req.params
            const libro = await this.#servicio.obtenerLibroPorId(id)

            if (Object.keys(libro).length == 0) {
                return res.status(404).json({ error: `No se encontró el libro con id ${id}` })
            }

            res.json(libro)
        }
        catch (error) {
            res.status(500).json({ url: req.url, method: req.method, error: error.message })
        }
    }

    guardarLibro = async (req, res) => {
        try {
            const libro = req.body

            if (Object.keys(libro).length == 0) {
                throw new Error('El libro está vacío')
            }

            const libroGuardado = await this.#servicio.guardarLibro(libro)
            res.status(201).json(libroGuardado)
        }
        catch (error) {
            res.status(400).json({ url: req.url, method: req.method, error: error.message })
        }
    }

    actualizarLibro = async (req, res) => {
        try {
            const { id } = req.params
            const libro = req.body

            const libroActualizado = await this.#servicio.actualizarLibro(id, libro)

            if (Object.keys(libroActualizado).length == 0) {
                return res.status(404).json({ error: `No se encontró el libro con id ${id}` })
            }

            res.json(libroActualizado)
        }
        catch (error) {
            res.status(400).json({ url: req.url, method: req.method, error: error.message })
        }
    }

    borrarLibro = async (req, res) => {
        try {
            const { id } = req.params
            const libroEliminado = await this.#servicio.borrarLibro(id)

            if (!libroEliminado) {
                return res.status(404).json({ error: `No se encontró el libro con id ${id}` })
            }

            res.json(libroEliminado)
        }
        catch (error) {
            res.status(500).json({ url: req.url, method: req.method, error: error.message })
        }
    }
}

export default Controlador
