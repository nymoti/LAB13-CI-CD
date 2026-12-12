const { Router } = require('express');
const controller = require('../controllers/productController');
const { validate, idParam, productRules, productWithCategoryRules, searchRules } = require('../middlewares/validation');

const router = Router();
const productService = require('../services/productService');

router.get('/', controller.getAll);
// avant /:id
router.get('/search', searchRules, validate, controller.search);
router.post('/with-category', productWithCategoryRules, validate, controller.createWithCategory);
router.get('/:id', idParam, validate, controller.getById);
router.get('/:id/price', idParam, validate, async (req, res) => {
  const { price } = await productService.getProductById(req.params.id);
  res.json({ price });
});
router.post('/', productRules, validate, controller.create);
router.put('/:id', idParam, productRules, validate, controller.update);
router.delete('/:id', idParam, validate, controller.remove);

module.exports = router;
