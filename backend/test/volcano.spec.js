import request from 'supertest'
import app from '../app/app.js'

describe('/api/volcanoes', () => {
    const restype= 'application/json; charset=utf-8'
    var token = null

    it('post /volcanoes ', async () => {
      await request(app)
        .post('/api/volcanoes')
        .set('Accept', 'application/json')
        .send({
            volcano_name: 'Something',
            location: 'Something',
            type: 'Something',
            last_eruption: 1,
            alert_level: 1
        })
        .expect('Content-Type', restype)
        .expect(201)

    })
    it('get /volcanoes', async () => {
      await request(app)
        .get('/api/volcanoes')
        .set('Accept', 'application/json')
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('put /volcanoes/:id', async () => {
      await request(app)
        .put('/api/volcanoes/1')
        .set('Accept', 'application/json')
        .send({
            name: 'Another'
        })
        .expect('Content-Type', restype)
        .expect(404)
    })
    it('delete /volcanoes/:id', async () => {
      await request(app)
        .delete('/api/volcanoes/1')
        .set('Accept', 'application/json')
        .expect(200)
    })
})
