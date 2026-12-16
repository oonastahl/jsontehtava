fetch('https://jaakkola.github.io/json/verkkosivusto.json')
    .then(response => response.json())
    .then(data => {
        let teksti = '<h1>' + data.otsikko + '</h1><p>' + data.kuvaus + '</p>';
        teksti += "<img src='" + data.kuva + "' alt='Kuva' width='300'>";
        teksti += "<h3>" + data.opintojakso.nimi + " " + data.opintojakso.tunnus + " " + data.opintojakso.opintopisteet + " op</h3>";
        teksti += "<ul>";
        // taulukkojen käsittely for-lauseella
        for (let i = 0; i < data.sisalto.length; i++) {
            teksti += "<li>" + data.sisalto[i] + "</li>";
        }
        teksti += "</ul>";

        // objektitaulukoiden käsittely for-in-lausekka
        for (let i=0; i<data.tekniikat.length; i++) {
            teksti += "<li>" + data.tekniikat[i].aihe + " <a href='" + data.tekniikat[i].linkki + "'>" + data.tekniikat[i].linkki + "</a> </li>";
        }
        teksti += "</ul>";

        document.getElementById('vastaus').innerHTML = teksti;
    })
    .catch(error => {
        console.error('Tietoa ei pystytty hakemaan:', error);
    });