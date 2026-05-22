import User from './user.js';
import sequelize from '../database/database.js'
import Volcano from './volcano.js';
import Researcher from './researcher.js';

const db = {};

/* Import your models and write here. */
db.User = User;
db.Volcano = Volcano;
db.Researcher = Researcher;

/*
Write the relationships between the models here.
*/


sequelize.sync({ force: true }) 
    .then(async () => {
        console.log("==========================================================");
        console.log("--- SIKER: A database.sqlite és a táblák LÉTREJÖTTEK! ---");
        console.log("==========================================================");

       
        await Volcano.bulkCreate([
            { "id": 1, "volcano_name": "Mount Etna", "location": "Italy", "type": "Stratovolcano", "last_eruption": 2024, "alert_level": 3 },
            { "id": 2, "volcano_name": "Mauna Loa", "location": "USA (Hawaii)", "type": "Shield Volcano", "last_eruption": 2022, "alert_level": 1 },
            { "id": 3, "volcano_name": "Sakurajima", "location": "Japan", "type": "Stratovolcano", "last_eruption": 2024, "alert_level": 3 },
            { "id": 4, "volcano_name": "Fagradalsfjall", "location": "Iceland", "type": "Shield Volcano", "last_eruption": 2023, "alert_level": 2 },
            { "id": 5, "volcano_name": "Mount St. Helens", "location": "USA", "type": "Stratovolcano", "last_eruption": 2008, "alert_level": 1 },
            { "id": 6, "volcano_name": "Kilauea", "location": "USA (Hawaii)", "type": "Shield Volcano", "last_eruption": 2023, "alert_level": 2 },
            { "id": 7, "volcano_name": "Popocatépetl", "location": "Mexico", "type": "Stratovolcano", "last_eruption": 2024, "alert_level": 2 },
            { "id": 8, "volcano_name": "Anak Krakatau", "location": "Indonesia", "type": "Caldera", "last_eruption": 2023, "alert_level": 3 },
            { "id": 9, "volcano_name": "Mount Yasur", "location": "Vanuatu", "type": "Stratovolcano", "last_eruption": 2024, "alert_level": 2 },
            { "id": 10, "volcano_name": "Parícutin", "location": "Mexico", "type": "Cinder Cone", "last_eruption": 1952, "alert_level": 0 },
            { "id": 11, "volcano_name": "Vesuvius", "location": "Italy", "type": "Stratovolcano", "last_eruption": 1944, "alert_level": 1 },
            { "id": 12, "volcano_name": "Cotopaxi", "location": "Ecuador", "type": "Stratovolcano", "last_eruption": 2023, "alert_level": 2 }
        ]);
        console.log("--- SIKER: Vulkán seeder adatok feltöltve! ---");

      
        await Researcher.bulkCreate([
            { "id": 1, "full_name": "Dr. Sarah Jenkins", "specialization": "Seismology", "affiliation": "USGS", "experience_years": 12 },
            { "id": 2, "full_name": "Prof. Hiroshi Tanaka", "specialization": "Magma Petrology", "affiliation": "University of Tokyo", "experience_years": 25 },
            { "id": 3, "full_name": "Elena Rodriguez", "specialization": "Gas Geochemistry", "affiliation": "INVOLCAN", "experience_years": 7 },
            { "id": 4, "full_name": "Dr. Marcus Thorne", "specialization": "Remote Sensing", "affiliation": "NASA Jet Propulsion Lab", "experience_years": 15 },
            { "id": 5, "full_name": "Anita Kumar", "specialization": "Volcanic Hazards", "affiliation": "GNS Science", "experience_years": 4 },
            { "id": 6, "full_name": "Jean-Pierre Dubois", "specialization": "Physical Volcanology", "affiliation": "IPGP Paris", "experience_years": 20 },
            { "id": 7, "full_name": "Dr. Linda Nielsen", "specialization": "Geodesy", "affiliation": "University of Iceland", "experience_years": 9 },
            { "id": 8, "full_name": "Carlos Mendez", "specialization": "Lava Rheology", "affiliation": "UNAM Mexico", "experience_years": 11 },
            { "id": 9, "full_name": "Dr. Sophie Mueller", "specialization": "Aerosol Analysis", "affiliation": "ETH Zurich", "experience_years": 6 }
        ]);
        console.log("--- SIKER: Kutató seeder adatok feltöltve! ---");
    })
    .catch(err => {
        console.error("Adatbázis automatizálási hiba:", err);
    });

export default db;