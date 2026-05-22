import db from '../../app/models/modrels.js';

async function up({ context: QueryInterface }) {
  if (db.Researcher) {
    await db.Researcher.bulkCreate([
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
  } else {
    await QueryInterface.bulkInsert('researchers', [

    ]);
  }

}

async function down({ context: QueryInterface }) {
  await QueryInterface.bulkDelete('researchers');
}

export { up, down }
