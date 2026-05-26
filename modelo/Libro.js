import Joi from 'joi'

class Libro {
    constructor({ titulo, autor, año }) {
        this.titulo = titulo
        this.autor = autor
        this.año = año
    }

    validar() {
        const schema = Joi.object({
            titulo: Joi.string().min(2).max(100).required(),
            autor: Joi.string().min(2).max(100).required(),
            año: Joi.number().integer().min(0).max(new Date().getFullYear()).required(),
        })

        const { error } = schema.validate({
            titulo: this.titulo,
            autor: this.autor,
            año: Number(this.año),
        })

        if (error) {
            throw new Error(error)
        }
    }

    get() {
        return {
            titulo: this.titulo,
            autor: this.autor,
            año: parseInt(this.año),
        }
    }
}

export default Libro
