let menu = ""
const registeredProperties = []
let propertyCount = 0

do {

menu = prompt(
        "quantidade de imoveis cadastrado: " + propertyCount + "\n" +
        "\n MENU DE IMOVEIS \n" +
        " esccolha a alternativa que deseja: \n" +
        "a)salvar um imóvel \n" +
        "b)mostrar todos os imóveis salvos \n" +
        "c)sair\n " 
    )

 switch(menu) {
        case "a" :
        let property = {}
        property.ownerName = prompt("insira o Nome do proprietário: ")
        property.numberOfBedrooms = parseFloat(prompt("insira a Quantidade de quartos: "))
        property.numberOfBathrooms = parseFloat(prompt("insira a Quantidade de banheiros: "))
        property.hasGarage = prompt("insira se possui garagem: (sim/não) ")
        registeredProperties.push(property)
        propertyCount++
        break

        case "b" :
        for (let i = 0; i < registeredProperties.length; i++) {
        alert(
          "Imóvel " +
            (i + 1) +
            "\nProprietário: " +
            registeredProperties[i].ownerName +
            "\nQuartos: " +
            registeredProperties[i].numberOfBedrooms +
            "\nBanheiros: " +
            registeredProperties[i].numberOfBathrooms +
            "\nPossui Garagem? " +
            registeredProperties[i].hasGarage
        )
      }
        break

        case "c" :
        alert("saindo...")
        break

        default :
        alert("opcão invalida")
    }

} while(menu !== "c")