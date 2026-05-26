import express from 'express'
import RouterLibros from './router/libros.js'

class Server {
    #port = null
    #routerLibros = null

    constructor(port) {
        this.#port = port
        this.#routerLibros = new RouterLibros().config()
    }

    start() {
        const app = express()

        app.use(express.json())
        app.use(express.urlencoded({ extended: true }))

        // Servicio de recursos estáticos del frontend
        app.use(express.static('public'))

        /* ------------------------------ */
        /*      API RESTful: libros       */
        /* ------------------------------ */
        app.use('/libros', this.#routerLibros)

        const port = this.#port
        const server = app.listen(port, () =>
            console.log(`Servidor API REST escuchando en http://localhost:${port}`)
        )

        server.on('error', error =>
            console.log(`Error en servidor ${error.message}`)
        )
    }
}

export default Server
