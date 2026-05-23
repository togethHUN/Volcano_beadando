import request from 'supertest'
import app from '../app/app.js'

describe('/api/researchers', () => {
    const restype= 'application/json; charset=utf-8'
    var token = null

    it('post /researchers ', async () => {
      await request(app)
        .post('/api/researchers')
        .set('Accept', 'application/json')
        .send({
            full_name: 'Something',
            specialization: 'Something',
            affiliation: 'Something',
            experience_years: 1
        })
        .expect('Content-Type', restype)
        .expect(201)

    })
    it('get /researchers', async () => {
      await request(app)
        .get('/api/researchers')
        .set('Accept', 'application/json')
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('put /researchers/:id', async () => {
      await request(app)
        .put('/api/researchers/1')
        .set('Accept', 'application/json')
        .send({
            full_name: 'Something'
        })
        .expect('Content-Type', restype)
        .expect(200)
    })
    it('delete /researchers/:id', async () => {
      await request(app)
        .delete('/api/researchers/1')
        .set('Accept', 'application/json')
        .expect(200)
    })
})
