import request from "supertest";
import app from "../app.js";

describe("Pruebas de autenticación", () => {

    test(
        "Login correcto",
        async () => {

            const respuesta =
                await request(app)
                    .post("/api/auth/login")
                    .send({
                        usuario: "admin",
                        password: "1234"
                    });

            expect(
                respuesta.status
            ).toBe(200);

            expect(
                respuesta.body.token
            ).toBeDefined();
        }
    );

    test(
        "Login incorrecto",
        async () => {

            const respuesta =
                await request(app)
                    .post("/api/auth/login")
                    .send({
                        usuario: "admin",
                        password: "xxxx"
                    });

            expect(
                respuesta.status
            ).toBe(401);
        }
    );

});