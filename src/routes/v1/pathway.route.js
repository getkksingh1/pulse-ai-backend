const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const pathwayValidation = require('../../validations/pathway.validation');
const pathwayController = require('../../controllers/pathway.controller');

const router = express.Router();

router
  .route('/')
  .post(auth('manageUsers'), validate(pathwayValidation.createPathway), pathwayController.createPathway)
  .get(validate(pathwayValidation.getPathways), pathwayController.getPathways);

router
  .route('/all')
  .get(validate(pathwayValidation.getAllPathways), pathwayController.getAllPathways);

router
  .route('/:pathwayId')
  .get(validate(pathwayValidation.getPathway), pathwayController.getPathway)
  .patch(auth('manageUsers'), validate(pathwayValidation.updatePathway), pathwayController.updatePathway)
  .delete(auth('manageUsers'), validate(pathwayValidation.deletePathway), pathwayController.deletePathway);

module.exports = router;

/**
 * @swagger
 * tags:
 *   name: Pathways
 *   description: Pathway management and retrieval
 */

/**
 * @swagger
 * /pathways/all:
 *   get:
 *     summary: Get all pathways with limited fields
 *     description: Retrieve all pathways with only specific fields (_id, title, description, pathway_id, stars, clones, tags, created_at).
 *     tags: [Pathways]
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Pathway title
 *       - in: query
 *         name: author
 *         schema:
 *           type: string
 *         description: Pathway author
 *       - in: query
 *         name: user_id
 *         schema:
 *           type: string
 *         description: User ID
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: sort by query in the form of field:desc/asc (ex. title:asc)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         default: 10
 *         description: Maximum number of pathways
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       title:
 *                         type: string
 *                       description:
 *                         type: string
 *                       pathway_id:
 *                         type: string
 *                       stars:
 *                         type: number
 *                       clones:
 *                         type: number
 *                       tags:
 *                         type: array
 *                         items:
 *                           type: string
 *                       created_at:
 *                         type: string
 *                         format: date-time
 *                 page:
 *                   type: integer
 *                   example: 1
 *                 limit:
 *                   type: integer
 *                   example: 10
 *                 totalPages:
 *                   type: integer
 *                   example: 1
 *                 totalResults:
 *                   type: integer
 *                   example: 1
 *       "400":
 *         $ref: '#/components/responses/BadRequest'
 */

/**
 * @swagger
 * /pathways:
 *   post:
 *     summary: Create a pathway
 *     description: Only admins can create pathways.
 *     tags: [Pathways]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - title
 *               - pathway_id
 *               - author
 *               - user_id
 *             properties:
 *               id:
 *                 type: number
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               pathway_id:
 *                 type: string
 *               nodes:
 *                 type: array
 *               edges:
 *                 type: array
 *               stars:
 *                 type: number
 *               clones:
 *                 type: number
 *               author:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *               user_id:
 *                 type: string
 *             example:
 *               id: 121
 *               title: Test Chatbot
 *               description: FAQ chatbot pathway
 *               pathway_id: b430a9f3-4b10-402a-b1f6-63f356d19922
 *               author: Onkar Sharma
 *               user_id: 3aae0e70-27ac-4db0-a51d-7c01f9a1d6f1
 *               tags: [FAQ, Knowledge Base]
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Pathway'
 *       "400":
 *         $ref: '#/components/responses/BadRequest'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *
 *   get:
 *     summary: Get all pathways
 *     description: Retrieve all pathways with optional filtering and pagination.
 *     tags: [Pathways]
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Pathway title
 *       - in: query
 *         name: author
 *         schema:
 *           type: string
 *         description: Pathway author
 *       - in: query
 *         name: user_id
 *         schema:
 *           type: string
 *         description: User ID
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: sort by query in the form of field:desc/asc (ex. name:asc)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         default: 10
 *         description: Maximum number of pathways
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 results:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Pathway'
 *                 page:
 *                   type: integer
 *                   example: 1
 *                 limit:
 *                   type: integer
 *                   example: 10
 *                 totalPages:
 *                   type: integer
 *                   example: 1
 *                 totalResults:
 *                   type: integer
 *                   example: 1
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 */

/**
 * @swagger
 * /pathways/{pathwayId}:
 *   get:
 *     summary: Get a pathway
 *     description: Fetch a pathway by pathway_id.
 *     tags: [Pathways]
 *     parameters:
 *       - in: path
 *         name: pathwayId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pathway ID
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Pathway'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   patch:
 *     summary: Update a pathway
 *     description: Only admins can update pathways.
 *     tags: [Pathways]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pathwayId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pathway ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               nodes:
 *                 type: array
 *               edges:
 *                 type: array
 *               stars:
 *                 type: number
 *               clones:
 *                 type: number
 *               author:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *             example:
 *               title: Updated Test Chatbot
 *               description: Updated FAQ chatbot pathway
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *                $ref: '#/components/schemas/Pathway'
 *       "400":
 *         $ref: '#/components/responses/BadRequest'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   delete:
 *     summary: Delete a pathway
 *     description: Only admins can delete pathways.
 *     tags: [Pathways]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pathwayId
 *         required: true
 *         schema:
 *           type: string
 *         description: Pathway ID
 *     responses:
 *       "204":
 *         description: No content
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */
