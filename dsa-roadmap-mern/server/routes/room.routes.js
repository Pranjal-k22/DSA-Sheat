const express = require('express');
const router = express.Router();
const roomController = require('../controllers/RoomController');
const optionalAuth = require('../middleware/optionalAuth');

router.use(optionalAuth);

router.get('/', (req, res, next) => roomController.getActiveRooms(req, res, next));
router.post('/create', (req, res, next) => roomController.createRoom(req, res, next));
router.get('/:roomId', (req, res, next) => roomController.getRoomDetails(req, res, next));
router.post('/:roomId/join', (req, res, next) => roomController.joinRoom(req, res, next));
router.post('/:roomId/messages', (req, res, next) => roomController.postMessage(req, res, next));

module.exports = router;
