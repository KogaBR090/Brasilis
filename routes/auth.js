const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

// Middleware de validação para registro
const registerValidation = [
    body('username')
        .trim()
        .isLength({ min: 3, max: 20 })
        .withMessage('Nome de usuário deve ter entre 3 e 20 caracteres')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Nome de usuário pode conter apenas letras, números e underscore'),
    body('email')
        .trim()
        .isEmail()
        .withMessage('Email inválido')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 6, max: 50 })
        .withMessage('Senha deve ter entre 6 e 50 caracteres')
];

// Middleware de validação para login
const loginValidation = [
    body('email')
        .trim()
        .isEmail()
        .withMessage('Email inválido')
        .normalizeEmail(),
    body('password')
        .notEmpty()
        .withMessage('Senha é obrigatória')
];

// @route   POST /api/auth/register
// @desc    Registrar novo usuário
// @access  Public
router.post('/register', registerValidation, async (req, res) => {
    try {
        // Validar entrada
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false,
                message: 'Erro de validação',
                errors: errors.array() 
            });
        }

        const { username, email, password } = req.body;

        // Verificar se usuário já existe
        const existingUser = await User.findOne({ 
            $or: [{ email }, { username: username.toLowerCase() }] 
        });

        if (existingUser) {
            if (existingUser.email === email) {
                return res.status(400).json({ 
                    success: false,
                    message: 'Email já cadastrado' 
                });
            }
            if (existingUser.username === username.toLowerCase()) {
                return res.status(400).json({ 
                    success: false,
                    message: 'Nome de usuário já existe' 
                });
            }
        }

        // Criar novo usuário
        const user = new User({
            username: username.toLowerCase(),
            email,
            password
        });

        await user.save();

        res.status(201).json({
            success: true,
            message: 'Usuário cadastrado com sucesso!',
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Erro no registro:', error);
        res.status(500).json({ 
            success: false,
            message: 'Erro ao cadastrar usuário',
            error: error.message 
        });
    }
});

// @route   POST /api/auth/login
// @desc    Fazer login
// @access  Public
router.post('/login', loginValidation, async (req, res) => {
    try {
        // Validar entrada
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false,
                message: 'Erro de validação',
                errors: errors.array() 
            });
        }

        const { email, password } = req.body;

        // Buscar usuário
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ 
                success: false,
                message: 'Email ou senha incorretos' 
            });
        }

        // Verificar senha
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({ 
                success: false,
                message: 'Email ou senha incorretos' 
            });
        }

        // Atualizar último login
        user.lastLogin = Date.now();
        await user.save();

        // Gerar token JWT
        const token = jwt.sign(
            { 
                id: user._id,
                username: user.username,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        res.json({
            success: true,
            message: 'Login realizado com sucesso!',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Erro no login:', error);
        res.status(500).json({ 
            success: false,
            message: 'Erro ao fazer login',
            error: error.message 
        });
    }
});

// @route   GET /api/auth/me
// @desc    Obter dados do usuário autenticado
// @access  Private
router.get('/me', async (req, res) => {
    try {
        // Pegar token do header
        const token = req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ 
                success: false,
                message: 'Acesso negado. Token não fornecido.' 
            });
        }

        // Verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Buscar usuário
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(404).json({ 
                success: false,
                message: 'Usuário não encontrado' 
            });
        }

        res.json({
            success: true,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                createdAt: user.createdAt,
                lastLogin: user.lastLogin
            }
        });

    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ 
                success: false,
                message: 'Token inválido' 
            });
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ 
                success: false,
                message: 'Token expirado' 
            });
        }
        console.error('Erro ao buscar usuário:', error);
        res.status(500).json({ 
            success: false,
            message: 'Erro ao buscar dados do usuário',
            error: error.message 
        });
    }
});

module.exports = router;
