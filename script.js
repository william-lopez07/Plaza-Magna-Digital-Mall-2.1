console.log("Plaza Magna Digital Mall cargado correctamente");
function buscarMarketplace() {

    let busqueda = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    if(busqueda.includes("gorra")){
        window.location.href = "./tiendas/elixxcaps.html";
    }

    else if(busqueda.includes("joya") || busqueda.includes("corezza")){
        window.location.href = "./tiendas/corezza.html";
    }

    else if(busqueda.includes("belleza")){
        window.location.href = "./tiendas/beauty.html";
    }

    else if(busqueda.includes("tecnologia")){
        window.location.href = "./tiendas/tech.html";
    }

    else if(busqueda.includes("hogar")){
        window.location.href = "./tiendas/home.html";
    }

    else{
        alert("No se encontraron resultados");
    }


}
function buscarMarketplace(){

    let busqueda = document
        .getElementById("searchInput")
        .value
        .toLowerCase();
        alert("Buscando: " + busqueda);
        if(busqueda.includes("gorra")){
        alert("Entró a gorra");
        window.location.href = "./tiendas/elixxcaps.html";
    }

    if(
        busqueda.includes("gorra") ||
        busqueda.includes("gorras") ||
        busqueda.includes("elixx") ||
        busqueda.includes("elixxcaps")
    ){

        document
        .getElementById("elixxcaps")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;
    }

    if(
        busqueda.includes("joya") ||
        busqueda.includes("joyas") ||
        busqueda.includes("pulsera") ||
        busqueda.includes("corezza")
    ){

        document
        .getElementById("corezza")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;
    }

    if(
        busqueda.includes("tecnologia") ||
        busqueda.includes("tecnología") ||
        busqueda.includes("laptop") ||
        busqueda.includes("audifonos") ||
        busqueda.includes("tech")
    ){

        document
        .getElementById("techshop")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;
    }

    if(
        busqueda.includes("belleza") ||
        busqueda.includes("perfume") ||
        busqueda.includes("cosmetico") ||
        busqueda.includes("cosmético")
    ){

        document
        .getElementById("beautystore")
        .scrollIntoView({
            behavior:"smooth"
        });

        return;
    }

    alert(
        "No se encontraron resultados para: " +
        busqueda
    );
}

document
.getElementById("searchInput")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        buscarMarketplace();
    }

});