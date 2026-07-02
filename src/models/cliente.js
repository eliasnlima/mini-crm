import clientes from '../config/db.js'

class Cliente{

    add(cliente){
        clientes.push(cliente)

        return cliente
    }
}

export default new Cliente()