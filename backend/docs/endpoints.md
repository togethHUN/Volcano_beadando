# Endpoints

## The endpoints

* /api/researchers
* /api/volcanoes

## Researchers

| Endpoint | Method | Auth | CRUD | Description |
| - | - | - | - | - |
| /researchers | GET | No | Read | Read all researchers |
| /researchers/:id | GET | No | Read | Read a researcher |
| /researchers | POST | No | Create | Create new researcher |
| /researchers/:id | PUT | No | Update | Update a researcher |
| /researchers/:id | DELETE | No | Delete | Delete a researcher |

### Get researchers

* GET /api/researchers

### Get one researcher

* GET /api/researchers

### Create researcher

* POST /api/researchers

Body data example:

```json
{
    "full_name": "Erős István",
    "specialization": "Seismology",
    "affiliation": "PAN Science",
    "experience_years": "5"
}
```

### Update a researcher

* PUT /api/researchers/25

Body data example:

```json
{
    "full_name": "Erős István",
    "specialization": "Seismology",
    "affiliation": "PAN Science",
    "experience_years": "5"
}
```

### Delete a researcher

Endpoint example:

* DELETE /api/researchers/25

## Vulcanoes

| Endpoint | Method | Auth | CRUD | Description |
| - | - | - | - | - |
| /volcanoes | GET | No | Read | Read all volcanoes |
| /volcanoes/:id | GET | No | Read | Read a volcano |
| /volcanoes | POST | No | Create | Create new volcano |
| /volcanoes/:id | PUT | No | Update | Update a volcano |
| /volcanoes/:id | DELETE | No | Delete | Delete a volcano |

### Get volcanoes

* GET /api/volcanoes

### Get a volcanoe

* GET /api/volcanoes/25

### Create new volcano

* POST /api/volcanoes

Body data example:

```json
{
    "volcano_name": "Vesuvius",
    "location": "Italy",
    "type": "Stratovolcano",
    "last_eruption": 2008,
    "alert_level": 2
}
```

### Update a volcano

* PUT /api/volcanoes/25

Body data example:

```json
{
    "volcano_name": "Vesuvius",
    "location": "Italy",
    "type": "Stratovolcano",
    "last_eruption": 2008,
    "alert_level": 2
}
```

### Delete a volcano

* DELETE /api/volcanoes/25
