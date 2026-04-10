let invoice = {
    name: "Matias",
    age: 31,
    products: [
         ["mouse razer", 49.99],
        ["monitor galax", 149.99],
         ["teclado razer", 89.99]

    ]
}

console.log(invoice.products)

generateInvoice(invoice)

function generateInvoice(invoice) {
    console.log(`O comprador é ${invoice.name}`)
    console.log(`A idade é ${invoice.age}`)

    for (let index in invoice.products){
let [productName, productPrice] = invoice.products[index]
        console.log(`comprou os produtos: ${productName} ${productPrice}`)
    }
   
    
}


class convidado {
    constructor(nome,idade,sexo) {
        this.nome = nome,
        this.idade = idade,
        this.sexo = sexo
    }

    aviso() {
        console.log(`O convidado ${this.nome} chegou!`)
    }
}

let pessoa = new convidado("Manoel", 31, "Masculino")
let pessoa2 = new convidado("Toin", 30, "Masculino")

pessoa.aviso()
pessoa2.aviso()






