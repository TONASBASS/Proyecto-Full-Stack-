import request from "supertest";
import app from "../app.js";

describe(
    "Pruebas del servidor",
    () => {

        test(
            "Ruta principal",
            async () => {

                const respuesta =
                    await request(app)
                        .get("/");

                expect(
                    respuesta.status
                ).toBe(200);

            }
        );

        test(
            "Ruta inexistente",
            async () => {

                const respuesta =
                    await request(app)
                        .get("/ruta-falsa");

                expect(
                    respuesta.status
                ).toBe(404);

            }
        );

    }
);