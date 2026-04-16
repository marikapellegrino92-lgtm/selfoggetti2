
let name;
let number;

let check = Number(prompt(`premi 1 se vuoi eliminare o aggiungere un contatto, \n premi 2 se vuoi modificare un contatto`))

let rubrica = {
    listaContatti: [
        {name: `Anna`, number: 3245671890},
        {name: `roberto`, number: 3879353721},
        {name: `fernando`, number: 6377382929},
    ],

    showAllContacts: function(){
        this.listaContatti.forEach(contatto => {
            console.log(`${contatto.name}: ${contatto.number}`);
        });
    },

    showContacts: function(nome){
        let contatto = this.listaContatti.find(contatto => 
            contatto.name.toLowerCase() === nome.toLowerCase()
        );
        
        if (contatto) {
            console.log(`CONTATTO TROVATO: ${contatto.name}: ${contatto.number}`);
        } else {
            console.log(`CONTATTO NON TROVATO`);
        }
    },

    removeAddContacts: function(nome, numero) {
        let contatto = this.listaContatti.find(contatto => contatto.name == nome);
        let index = this.listaContatti.indexOf(contatto);

        if (contatto) {
            this.listaContatti.splice(index, 1);
            console.log('CONTATTO ELIMINATO');
        } else {
            this.listaContatti.push({name: nome, number: numero});
            console.log('CONTATTO AGGIUNTO');
        }
    },

    editContact: function (nome, newNumber) {
        let contatto = this.listaContatti.find(contatto => contatto.name == nome);

        if (contatto) {
            contatto.number = newNumber;
            console.log(`CONTATTO MODIFICATO: ${contatto.name} → ${contatto.number}`);
        } else {
            console.log(`CONTATTO NON TROVATO`);
        }
    }
};


rubrica.showContacts(`name`);




switch (check) {
    case 1:
       name = prompt(`inserisci il nome del contatto`) 
       number = prompt(`inserisci il numero del contatto`)
       rubrica.removeAddContacts(name, number)
        break;

    case 2:
        name = prompt(`inserisci il nome del contatto`) 
       number = prompt(`inserisci il numero del contatto`)
       rubrica.editContact(name, number)
}

    rubrica.showAllContacts


