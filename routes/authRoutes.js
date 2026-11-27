import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", (req, res) => {

    const { usuario, password } =
        req.body;

    let rol = null;

    if (
        usuario === "admin" &&
        password === "1234"
    ) {

        rol = "admin";

    } else if (
        usuario === "usuario" &&
        password === "1234"
    ) {

        rol = "usuario";

    }

    if (rol) {

        const token = jwt.sign(
            {
                usuario,
                rol
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.json({
            token,
            rol
        });

    }

    res.status(401).json({
        mensaje:
            "Credenciales incorrectas"
    });

});

export default router;