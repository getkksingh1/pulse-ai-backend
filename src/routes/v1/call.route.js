const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const callValidation = require('../../validations/call.validation');
const callController = require('../../controllers/call.controller');

const router = express.Router();

router
  .route('/')
  .get(auth(), validate(callValidation.getCalls), callController.getCalls);

router
  .route('/:callId')
  .get(auth(), validate(callValidation.getCall), callController.getCall);

router
  .route('/:callId/recording')
  .get(auth(), validate(callValidation.getCallRecording), callController.getCallRecording);

module.exports = router;

/**
 * @swagger
 * tags:
 *   name: Calls
 *   description: Call management and retrieval from Bland AI
 */

/**
 * @swagger
 * /calls:
 *   get:
 *     summary: Get all calls
 *     description: Retrieve all calls from Bland AI with optional pagination.
 *     tags: [Calls]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *         description: Maximum number of calls to return
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           minimum: 0
 *         description: Number of calls to skip
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 total_count:
 *                   type: integer
 *                   example: 7
 *                 count:
 *                   type: integer
 *                   example: 7
 *                 calls:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       c_id:
 *                         type: string
 *                       created_at:
 *                         type: string
 *                         format: date-time
 *                       updated_at:
 *                         type: string
 *                         format: date-time
 *                       call_length:
 *                         type: number
 *                       to:
 *                         type: string
 *                       from:
 *                         type: string
 *                       inbound:
 *                         type: boolean
 *                       max_duration:
 *                         type: number
 *                       completed:
 *                         type: boolean
 *                       queue_status:
 *                         type: string
 *                       recording_url:
 *                         type: string
 *                       summary:
 *                         type: string
 *                       price:
 *                         type: number
 *                       call_ended_by:
 *                         type: string
 *                       pathway_id:
 *                         type: string
 *                       call_id:
 *                         type: string
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 */

/**
 * @swagger
 * /calls/{callId}:
 *   get:
 *     summary: Get a call
 *     description: Fetch a specific call by call ID from Bland AI.
 *     tags: [Calls]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: callId
 *         required: true
 *         schema:
 *           type: string
 *         description: Call ID
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 call:
 *                   type: object
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */

/**
 * @swagger
 * /calls/{callId}/recording:
 *   get:
 *     summary: Get call recording
 *     description: Fetch the recording for a specific call by call ID from Bland AI.
 *     tags: [Calls]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: callId
 *         required: true
 *         schema:
 *           type: string
 *         description: Call ID
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */
