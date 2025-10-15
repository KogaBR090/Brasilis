const jwt = require('jsonwebtoken');

// Middleware para verificar token JWT
const authMiddleware = async (req, res, next) => {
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
        
        // Adicionar informações do usuário à requisição
        req.user = decoded;
        
        next();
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
        res.status(500).json({ 
            success: false,
            message: 'Erro na autenticação',
            error: error.message 
        });
    }
};

module.exports = authMiddleware;
