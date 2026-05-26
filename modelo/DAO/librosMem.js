class ModeloMem {
    #libros = []

    constructor() {
        const libros = [
            {
                id: '1',
                titulo: 'El principito',
                autor: 'Antoine de Saint-Exupéry',
                año: 1943,
            },
            {
                id: '2',
                titulo: 'Cien años de soledad',
                autor: 'Gabriel García Márquez',
                año: 1967,
            },
            {
                id: '3',
                titulo: 'Rayuela',
                autor: 'Julio Cortázar',
                año: 1963,
            },
        ]

        this.#libros = libros
    }

    obtenerLibros = async () => {
        return this.#libros
    }

    obtenerLibroPorId = async id => {
        const libro = this.#libros.find(libro => libro.id == id)
        return libro || {}
    }

    guardarLibro = async libro => {
        libro.id = String(parseInt(this.#libros[this.#libros.length - 1]?.id || 0) + 1)
        this.#libros.push(libro)

        return libro
    }

    actualizarLibro = async (id, libro) => {
        const index = this.#libros.findIndex(libro => libro.id == id)

        if (index == -1) {
            return {}
        }

        libro.id = id

        const libroAnterior = this.#libros[index]
        const libroActualizado = { ...libroAnterior, ...libro }

        this.#libros.splice(index, 1, libroActualizado)

        return libroActualizado
    }

    borrarLibro = async id => {
        const index = this.#libros.findIndex(libro => libro.id == id)

        if (index == -1) {
            return null
        }

        const libroEliminado = this.#libros.splice(index, 1)[0]
        return libroEliminado
    }
}

export default ModeloMem
