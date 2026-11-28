const { createApp } = Vue;

createApp({

    data() {

        return {
            
            usuario: "",

            password: "",

            mensaje: "",

            colorMensaje: "black"

        };

    },

    methods: {

        async login() {

            try {

                const respuesta =
                    await fetch(
                        "/api/auth/login",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                usuario: this.usuario,
                                password: this.password
                            })
                        }
                    );

                const datos =
                    await respuesta.json();

                if (respuesta.ok) {

                    localStorage.setItem(
                        "token",
                        datos.token
                    );

                    this.mensaje =
                        "Login correcto";

                    this.colorMensaje =
                        "green";

                    setTimeout(
                        () => {

                            window.location.href =
                                "dashboard.html";

                        },
                        1000
                    );

                } else {

                    this.mensaje =
                        datos.mensaje;

                    this.colorMensaje =
                        "red";

                }

            } catch (error) {

                this.mensaje =
                    "Error al conectar con el servidor";

                this.colorMensaje =
                    "red";

            }

        }

    }

}).mount("#app");