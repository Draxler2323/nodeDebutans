const controllerArticle=require('../controllers/controllerArticle')
const router = require('express').Router()
router.get('/' ,controllerArticle.getArticle)
// router.get('/:id' ,controllerArticle.getArticleById)
router.post('/create',controllerArticle.createArticle)
router.put('/update/:id' ,controllerArticle.updateArticle)
router.delete('/:id' ,controllerArticle.deleteArticle)

module.exports= router