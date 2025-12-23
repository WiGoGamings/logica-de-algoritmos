 const ClientesBigParty = [  "Ana" , "Elena" , "Anderson" , "Patricia" , "Rodrigo" , "Alana"  , "Ezequiel" ] 
function PorParejas  ( Atv ) {
     let Empieza = 0 ;
    let Termina = 1 ;

    while (Termina < Atv.length) {
        const Inicio1 = Atv [Empieza[0]];
        const Inicio2 = Atv [Termina [1]];

        if (Inicio1 == Inicio2 ) {
            return  [Atv[Empieza], Atv[Termina]];

        }

        Empieza++;
        Termina++;

    }


        return null;


}

console.log(PorParejas(ClientesBigParty)); 

const productos = ["Mesa", "Mango", "Silla", "Sopa", "Monitor", "Manzana", "Suéter", "Cable"];

function agruparPorInicial(arr) {

    const ordenados = arr.slice().sort();

    let i = 0;
    let j = 1;

    const parejas = [];

    while (j < ordenados.length) {
        const inicial1 = ordenados[i][0];
        const inicial2 = ordenados[j][0];

        if (inicial1 === inicial2) {
            parejas.push([ordenados[i], ordenados[j]]);
        }

        i++;
        j++;
    }

    const filtradas = parejas.filter(par => 
        par[0].length >= 5 && par[1].length >= 5
    );

    return filtradas;
}

console.log(agruparPorInicial(productos));
        
        





