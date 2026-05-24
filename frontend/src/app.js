/*
* File: app.js
* Author: Tóth Gergely
* Copyright: 2026, Tóth Gergely
* Group: Szoft I/N
* Date: 2026-05-24
* Github: https://github.com/togethHUN/
* Licenc: MIT
*/






import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

const API_URL = 'http://localhost:8000/api/researchers'

const doc = {
    tbody: document.querySelector('#tbody'),
    
    navHome: document.querySelector('#nav-home'),
    navData: document.querySelector('#nav-data'),
    navAbout: document.querySelector('#nav-about'),
    
    homeContent: document.querySelector('#home-content'),
    dataContent: document.querySelector('#data-content'),
    aboutContent: document.querySelector('#about-content')
}


function showPage(activeSection, activeBtn) {

    doc.homeContent.classList.add('d-none');
    doc.dataContent.classList.add('d-none');
    doc.aboutContent.classList.add('d-none');


    doc.navHome.classList.remove('active');
    doc.navData.classList.remove('active');
    doc.navAbout.classList.remove('active');


    activeSection.classList.remove('d-none');
    activeBtn.classList.add('active');
}


doc.navHome.addEventListener('click', () => {
    showPage(doc.homeContent, doc.navHome);
});

doc.navAbout.addEventListener('click', () => {
    showPage(doc.aboutContent, doc.navAbout);
});

doc.navData.addEventListener('click', () => {
    showPage(doc.dataContent, doc.navData);
    getResearchers(); 
});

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