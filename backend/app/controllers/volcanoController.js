import Volcano from '../models/volcano.js'

const VolcanoController = {
    async index(req, res) {
        try {
            await VolcanoController.tryIndex(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryIndex(req, res) {
        const volcanoes = await Volcano.findAll()
        res.status(200)
        res.json({
            success: true,
            data: volcanoes
        })
    },
    async show(req, res) {
        try {
            await VolcanoController.tryShow(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryShow(req, res) {
        const volcano = await Volcano.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: volcano
        })
    },
    async store(req, res) {
        try {
            await VolcanoController.tryStore(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryStore(req, res) {
        const volcano = await Volcano.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: volcano
        })
    },
    async update(req, res) {
        try {
            await VolcanoController.tryUpdate(req, res)
        }catch(error) {
            let actualMessage = '';
            if(error.message == 'Fail! Record not found!') {
                actualMessage = error.message
                res.status(404)
            }else {
                res.status(500)
                actualMessage = 'Fail! The query is failed!'
            }
            
            res.json({
                success: false,
                message: actualMessage
            })
        }
    },
    async tryUpdate(req, res) {
        const recordNumber = await Volcano.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const volcano = await Volcano.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: volcano
        })
    },
    async destroy(req, res) {
        try {
            await VolcanoController.tryDestroy(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryDestroy(req, res) {
        const volcano = await Volcano.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: volcano
        })
    }
}

export default VolcanoController
