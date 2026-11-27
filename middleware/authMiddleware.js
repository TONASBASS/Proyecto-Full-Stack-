import jwt from "jsonwebtoken";

const verificarToken =
    (
        req,
        res,
        next
    ) => {

        const token =
            req.header(
                "Authorization"
            );

        if (!token) {

            return res
                .status(401)
                .json({
                    mensaje:
                        "Acceso denegado"
                });

        }

        try {

            const usuario =
                jwt.verify(
                    token,
                    process.env.JWT_SECRET
                );

            req.usuario =
                usuario;

            next();

        } catch (error) {

            return res
                .status(401)
                .json({
                    mensaje:
                        "Token inválido"
                });

        }

    };

export default verificarToken;