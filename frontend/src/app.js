import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'


const API_URL = 'http://localhost:8000/api/researchers'

const doc = {
    tbody: document.querySelector('#tbody')
}

async function getResearchers() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Hiba a letöltés során');
        }
        const adatok = await response.json();
        
   
        render(adatok);
    } catch (error) {
        console.error("Nem sikerült elérni a backendet:", error);
        if (doc.tbody) {
            doc.tbody.innerHTML = `<tr><td colspan="5" class="text-danger text-center">Hiba az adatok betöltésekor!</td></tr>`;
        }
    }


}


function render(kutatok) {
    if (!doc.tbody) return;

    var rows = '';
    for (const elem of kutatok) {
        
        var row = `
            <tr>
                <td>${elem.id}</td>
                <td><strong>${elem.full_name}</strong></td>
                <td>${elem.specialization}</td>
                <td>${elem.affiliation}</td>
                <td>${elem.experience_years}</td>
            </tr>
        `;
        rows += row;
    }

    doc.tbody.innerHTML = rows;
}

getResearchers()