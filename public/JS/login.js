const form =
document.getElementById(
    "formLogin"
);

form.addEventListener(

    "submit",

    async(event)=>{

        event.preventDefault();

        const email =
        document.getElementById(
            "email"
        ).value;

        const senha =
        document.getElementById(
            "senha"
        ).value;

        const response =

        await fetch(

            "/api/auth/login",

            {

                method:"POST",

                headers:{
                    "Content-Type":
                    "application/json"
                },

                body:JSON.stringify({

                    email,
                    senha
                })
            }
        );

        const data =
        await response.json();

        if(response.ok){

            localStorage.setItem(

                "token",

                data.token
            );

            localStorage.setItem(

                "usuario",

                JSON.stringify(
                    data.usuario
                )
            );

            window.location =
            "/dashboard.html";

        }else{

            alert(
                data.error
            );
        }
    }
);