import Researcher from '../models/researcher.js'

const ResearcherController = {
    async index(req, res) {
        try {
            await ResearcherController.tryIndex(req, res)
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
        const researchers = await Researcher.findAll()
        res.status(200)
        res.json({
            success: true,
            data: researchers
        })
    },
    async show(req, res) {
        try {
            await ResearcherController.tryShow(req, res)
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
        const researcher = await Researcher.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: researcher
        })
    },
    async store(req, res) {
        try {
            await ResearcherController.tryStore(req, res)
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
        const researcher = await Researcher.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: researcher
        })
    },
    async update(req, res) {
        try {
            await ResearcherController.tryUpdate(req, res)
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
        const recordNumber = await Researcher.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const researcher = await Researcher.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: researcher
        })
    },
    async destroy(req, res) {
        try {
            await ResearcherController.tryDestroy(req, res)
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
        const researcher = await Researcher.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: researcher
        })
    }
}

export default ResearcherController
