import db from '../../app/models/modrels.js';

async function up({ context: QueryInterface }) {
  if (db.Volcano) {
    await db.Volcano.bulkCreate([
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
  } else {
    await QueryInterface.bulkInsert('volcanoes', [

    ]);
  }

}

async function down({ context: QueryInterface }) {
  await QueryInterface.bulkDelete('volcanoes');
}

export { up, down }
