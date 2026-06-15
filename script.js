// Base de datos COMPLETA extraída de tu PDF oficial de IMPERIUM LUXURY
const catalogoPerfumes = {
    caballero: [
        "Afnan - 9 PM", "Animale - Animale", "Antonio Banderas - Blue Seduction", 
        "Armaf - Club De Nuit Intense", "Avon - 300 KM", "Avon - Mezmerize", 
        "Azzaro - Azzaro", "Bharara - King", "Bvlgari - Aqua Pour Homme", 
        "Bvlgari - Man In Black", "Bvlgari - Wood", "Calvin Klein - CK One", 
        "Calvin Klein - Escape", "Calvin Klein - Eternity", "Calvin Klein - Obsession", 
        "Carolina Herrera - 212", "Carolina Herrera - 212 VIP", "Carolina Herrera - 212 VIP Black", 
        "Carolina Herrera - 212 VIP Extra Red", "Carolina Herrera - 212 VIP Heroes", 
        "Carolina Herrera - 212 VIP Wild Party", "Carolina Herrera - 212 VIP Wins", 
        "Carolina Herrera - Bad Boy", "Carolina Herrera - CH", "Carolina Herrera - CH Prive", 
        "Cartier - Declaracion", "Cartier - Eau", "Cartier - Santos", "Chanel - Bleu", 
        "Christian Dior - Fahrenheit", "Christian Dior - Sauvage", "Christian Dior - Sauvage Elixir", 
        "Clinique - Happy", "Creed - Aventus", "Creed - Silver Mountain", 
        "Cristiano Ronaldo - CR7 Fearless", "Cyzone - Nitro", "Cyzone - Bad Man", 
        "Diesel - Only The Brave", "Diesel - Plus White", "Diesel - Tattoo Man", 
        "Dolce & Gabbana - K", "Dolce & Gabbana - Light Blue", "Dumont - Nitro Intense", 
        "Dumont - Cardigan", "Esika - Dorsay", "Esika - Winner Sport", "Facconable - Facconable", 
        "Giorgio Armani - Armani Code", "Giorgio Armani - Aqua Di Gio", "Giorgio Armani - Aqua Di Gio Profumo", 
        "Giorgio Armani - Emporio Armani", "Givenchy - Angel y Demonio", "Givenchy - Blue", 
        "Gucci - Por Homme II", "Guy Laroche - Drakkar Noir", "Hugo Boss - Boss In Motion", 
        "Hugo Boss - Bottled Gris", "Hugo Boss - Bottled Night", "Hugo Boss - Cantimplora", 
        "Hugo Boss - Energise", "Hugo Boss - Orange", "Hugo Boss - Red", 
        "Hugo Boss - The Scent Intense", "Hugo Boss - Unlimited", "Hugo Boss - XY", 
        "Ilmin - Il Kakuno", "Jean Pascal - Jean Pascal", "Jean Paul Gaultier - Le Beau", 
        "Jean Paul Gaultier - Le Male", "Jean Paul Gaultier - Le Male Elixir", "Jean Paul Gaultier - Scandal", 
        "Jean Paul Gaultier - Ultra Male", "Lacoste - Essential", "Lacoste - L.12.12. Blanc", 
        "Lacoste - L.12.12. Noir", "Lacoste - L.12.12. Red", "Lapidus - Lapidus", 
        "Lattafa - Asad", "Lattafa - Asad Bourbon", "Lattafa - Asad Zanzibar", 
        "Lattafa - Fakhar Black", "Lattafa - His Confession", "Issey Miyake - Issey Miyake", 
        "Issey Miyake - Issey Miyake Nuit", "Lorenzo Pazzaglia - Summer Hammer", 
        "Louis Vuitton - Meteore", "Louis Vuitton - Ombre Nomade", "Montblanc - Emblem", 
        "Montblanc - Legend", "Montblanc - Legend Red", "Montblanc - Starwalker", 
        "Moschino - Toy Boy", "Nautica - Nautica Voyage", "Natura - Kaiak", 
        "Paco Rabanne - Black XS", "Paco Rabanne - Black XS L'Exces", "Paco Rabanne - Invictus", 
        "Paco Rabanne - Invictus Elixir", "Paco Rabanne - Invictus Legend", "Paco Rabanne - Invictus Parfum", 
        "Paco Rabanne - Invictus Victory", "Paco Rabanne - One Million", "Paco Rabanne - One Million Gold", 
        "Paco Rabanne - One Million Lucky", "Paco Rabanne - One Million Prive", "Paco Rabanne - One Million Royal", 
        "Paco Rabanne - Phantom", "Paco Rabanne - XS", "Paco Rabanne - Phantom Parfum", 
        "Paco Rabanne - Pure", "Paris Hilton - Paris Hilton", "Paris Hilton - Gold Rush", 
        "Perry Ellis - 360", "Perry Ellis - 360 Red", "Prada - Luna Rossa Ocean", 
        "Ralph Lauren - Polo Blue", "Ralph Lauren - Polo Red", "Ralph Lauren - Polo Ultra Blue", 
        "Roger & Gallet - Maria Farina", "Thierry Mugler - Angel", "Tommy Hilfiger - Tommy Hilfiger", 
        "Valentino - Uomo Born In Roma Intense", "Versace - Blue Jeans", "Versace - Dylan Blue", 
        "Versace - Eau Fraiche", "Versace - Eros", "Versace - Eros Energy", 
        "Versace - Eros Flame", "Victorinox - Swiss Army", "Yanbal - Adrenaline", 
        "Yanbal - Arom", "Yanbal - No 43 Paralelo", "Yanbal - Ohm", "Yanbal - Ohm Soul", 
        "Yanbal - Osadia", "Yanbal - Solo", "Yanbal - Temptation"
    ],
    unisex: [
        "Afnan - 9 AM Dive", "Afnan - 9 PM Rebel", "Al Haramain - Amber Oud Gold", 
        "Al Haramain - Amber Oud Blue Edition", "Armaf - Club De Nuit Milestone", 
        "Armaf - Odissey Dubai Chocolat", "Armaf - Odissey Limon Fresh", "Armaf - Odissey Spectra", 
        "Armaf - Mandarin Sky", "Bond No 9 - Bleecker Street", "Ilmin - Il Ego", 
        "Initio - Oud For Greatness Neo", "Initio - Side Effect", "Lattafa - Afection", 
        "Lattafa - Art Of Universe", "Lattafa - Atlas", "Lattafa - Emeer", 
        "Lattafa - Honor y Glory", "Lattafa - Jasoor", "Lattafa - Khamrah", 
        "Lattafa - Khamrah Dukhan", "Lattafa - Khamrah Qahwa", "Lattafa - Sehr", 
        "Lattafa - Shaheen Gold", "Lattafa - Sublime", "Maison Francis - Baccarat Rouge 540", 
        "Montale - Arabians Tonka", "Montale - Intense Café", "Montale - Rose Night", 
        "Montale - Starry Night", "Moschino - Toy 2 Pearl", "Natura - Frescor de Castanha", 
        "Orientica - Amber Noir", "Orientica - Amber Rouge", "Orientica - Oud Saffron", 
        "Orientica - Royal Amber", "Orientica - Velvet Gold", "Xerjoff - Erba Pura"
    ],
    dama: [
        "Ahli - Corvus", "Ahli - Karpos", "Ahli - Vega", "Afnan - 9 AM", 
        "Ariana Grande - Cloud", "Ariana Grande - Cloud Pink", "Ariana Grande - Rem", 
        "Ariana Grande - Sweet Like Candy", "Ariana Grande - Thank U Next", "Armaf - Club De Nuit", 
        "Armaf - Island Bliss", "Armaf - Odissey Candee", "Armaf - Yum Yum", 
        "Avon - Mezmerize", "Benetton - Tribu", "Bharara - Niche", "Bharara - Rose", 
        "Britney Spears - Fantasy", "Burberry - Burberry Her Elixir", "Burberry - Burberry London", 
        "Bvlgari - Omnia Amethyste", "Bvlgari - Omnia Coral", "Bvlgari - Omnia Crystalline", 
        "Calvin Klein - CK In 2U", "Calvin Klein - Escape", "Carolina Herrera - 212", 
        "Carolina Herrera - 212 VIP", "Carolina Herrera - 212 VIP Club", "Carolina Herrera - 212 VIP Heroes", 
        "Carolina Herrera - 212 VIP Party Fever", "Carolina Herrera - 212 VIP Rose", "Carolina Herrera - 212 VIP Sexy", 
        "Carolina Herrera - 212 VIP Wild Party", "Carolina Herrera - Carolina Herrera", "Carolina Herrera - CH", 
        "Carolina Herrera - CH Prive", "Carolina Herrera - Good Girl", "Carolina Herrera - Good Girl Blush", 
        "Carolina Herrera - Good Girl Legere", "Carolina Herrera - La Bomba", "Carolina Herrera - Very Good Girl", 
        "Chanel - Chance", "Chanel - Coco Mademoiselle", "Chanel - No. 5", 
        "Christian Dior - J'adore", "Christian Dior - Miss Dior", "Christian Dior - Poison", 
        "Creed - Carmina", "Creed - Spring Flower", "Dolce & Gabbana - Light Blue", 
        "Elizabeth Arden - Quinta Avenida", "Elizabeth Taylor - Diamante Blanco", "Escada - Sorbetto Rosso", 
        "Esika - L'image", "Fred Hayman - 273", "Fred Hayman - Touch", 
        "Georgina Rodriguez - Sense Laverne", "Giorgio Armani - Si", "Givenchy - Angel y Demonio", 
        "Guess - Guess", "Ilmin - Il Femme", "Ilmin - Il Rosso", 
        "Jean Paul Gaultier - Classique", "Jean Paul Gaultier - Scandal", "Jesus Del Pozo - Halloween", 
        "Juicy Couture - Juicy Sucre", "Katy Perry - Meow", "Kayali - Bougee Marshmallow", 
        "Kenzo - Flower", "Kim Kardashian - Gold", "Kylie Jenner - Cosmic", 
        "Lacoste - Pour Elle Sparkling", "Lacoste - Touch of Pink", "Lancome - La Vie Est Belle", 
        "Lattafa - Eclaire", "Lattafa - Haya", "Lattafa - Her Confession", 
        "Lattafa - Mayar", "Lattafa - Noble Blush", "Lattafa - Yara", 
        "Lattafa - Yara Candy", "Lattafa - Yara Moi", "Lattafa - Yara Tous", 
        "L'eau d'Issey - Issey Miyake", "Lolita Lempicka - Lolita Lempicka", "Marly - Delina Parfum", 
        "Nina Ricci - Bella", "Moschino - Toy 2", "Moschino - Toy 2 Bubble Gum", 
        "Natura - Kaiak", "Oscar de la Renta - Oscar de la Renta", "Orientica - Dania Orientica Premium", 
        "Paco Rabanne - Lady Million", "Paco Rabanne - Olympea", "Paco Rabanne - Phantom", 
        "Paris Hilton - Can Can", "Paris Hilton - Can Can Burlesque", "Paris Hilton - Dazzle", 
        "Paris Hilton - Gold Rush", "Paris Hilton - Heiress", "Paris Hilton - Paris Hilton", 
        "Paris Hilton - Passport in Paris", "Perry Ellis - 360", "Ralph Lauren - Ralph", 
        "Shakira - S", "Shakira - S Rock", "Sofia Vergara - Sofia", 
        "Thierry Mugler - Angel", "Tommy Hilfiger - Tommy Girl", "Valentino - Uomo Born In Roma", 
        "Versace - Bright Crystal Absolu", "Victoria's Secret - Bombshell", "Victoria's Secret - Coconut", 
        "Victoria's Secret - Mango Temptation", "Victoria's Secret - Pure Seduction", "Victoria's Secret - Vainilla", 
        "Yanbal - Adrenaline", "Yanbal - Ccori", "Yanbal - Ccori Pasion", 
        "Yanbal - Ccori Rose", "Yanbal - Celos", "Yanbal - Cielo", 
        "Yanbal - Gaia", "Yanbal - Musk", "Yanbal - Osadia"
    ]
};

function actualizarCatalogo() {
    const categoriaSeleccionada = document.getElementById("categoria").value;
    const selectPerfume = document.getElementById("perfume");
    
    selectPerfume.innerHTML = "";
    const listaPerfumes = catalogoPerfumes[categoriaSeleccionada];
    
    listaPerfumes.forEach(perfume => {
        let opc = document.createElement("option");
        opc.value = perfume;
        opc.innerText = perfume;
        selectPerfume.appendChild(opc);
    });
}

function coloredClick() {
    calcularPedido();
}

function calcularPedido() {
    const inputNombre = document.getElementById("nombreCliente");
    const selectCategoria = document.getElementById("categoria");
    const selectPerfume = document.getElementById("perfume");
    const selectTamano = document.getElementById("tamano");
    const envios = document.getElementsByName("envio");

    const nombreCliente = inputNombre.value.trim();
    const lineaPerfumeria = selectCategoria.options[selectCategoria.selectedIndex].text.split(" ")[2];
    const nombrePerfume = selectPerfume.value || "Ninguno";
    const precioBase = parseFloat(selectTamano.value);
    const nombreTamano = selectTamano.options[selectTamano.selectedIndex].text.split(" ($")[0];

    if (nombreCliente !== "") {
        document.getElementById("errorNombre").style.display = "none";
    }

    let costoEnvio = 0;
    let destinoEnvio = "Riohacha";
    
    for (let i = 0; i < envios.length; i++) {
        if (envios[i].checked) {
            costoEnvio = parseFloat(envios[i].value);
            destinoEnvio = i === 0 ? "Riohacha" : "Hatonuevo";
            break;
        }
    }

    const totalPedido = precioBase + costoEnvio;

    const formatearMoneda = (valor) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(valor);
    };

    document.getElementById("resumen").innerHTML = `
        <strong>Cliente:</strong> ${nombreCliente === "" ? "<i>No registrado</i>" : nombreCliente}<br>
        <strong>Fragancia:</strong> ${nombrePerfume}<br>
        <strong>Presentación:</strong> ${nombreTamano}<br>
        <strong>Envío:</strong> Envíos a ${destinoEnvio} (${costoEnvio === 0 ? 'Gratis' : formatearMoneda(costoEnvio)})
    `;
    
    document.getElementById("precio-total").innerText = formatearMoneda(totalPedido);

    // CAMBIA AQUÍ: Coloca tu número real de celular manteniendo el 57 adelante
    const numeroWhatsApp = "573128398715"; 
    
    let textoMensaje = `✨ *NUEVO PEDIDO - IMPERIUM LUXURY* ✨\n\n`;
    textoMensaje += `Hola, mi nombre es *${nombreCliente === "" ? "[Tu Nombre]" : nombreCliente}*.\n`;
    textoMensaje += `Me interesa apartar la siguiente fragancia de su catálogo:\n\n`;
    textoMensaje += `▪️ *Línea:* Perfumería de ${lineaPerfumeria}\n`;
    textoMensaje += `▪️ *Fragancia:* ${nombrePerfume}\n`;
    textoMensaje += `▪️ *Presentación:* ${nombreTamano}\n`;
    textoMensaje += `▪️ *Entrega en:* ${destinoEnvio}\n\n`;
    textoMensaje += `*Total a pagar:* ${formatearMoneda(totalPedido)}\n\n`;
    textoMensaje += `Quedo atento para verificar disponibilidad y entrega.`;

    const textoCodificado = encodeURIComponent(textoMensaje);
    
    // Solución definitiva al error de esquema en navegadores móviles
    const boton = document.getElementById("btn-whatsapp");
    boton.href = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${textoCodificado}`;
    boton.target = "_blank";
}

function validarEnvio(event) {
    const nombre = document.getElementById("nombreCliente").value.trim();
    if (nombre === "") {
        event.preventDefault(); 
        document.getElementById("errorNombre").style.display = "block"; 
        document.getElementById("nombreCliente").focus(); 
    }
}

window.onload = function() {
    actualizarCatalogo();
    calcularPedido();
};
