<html>
    <head>
        <title>A simple page</title>
    </head>
    <body>
        <section id="seccion1">
            <p name="parrafo1" class="parrafoBonito"><a>link</a> Un parrafo</p> 
            <p name="parrafo2" class="parrafoBonito">Segundo parrafo</p>
        </section>

        <section id="seccion2" class="bonita">
            <img src="">
        </section>
        
        <script>
            let seccion = document.getElementsByTagName("section");
            console.log(seccion);

            let parrafo1 = document.getElementsByName("parrafo1");
            console.log(parrafo1);

            let seccion2 = document.getElementById("seccion2");
            console.log(seccion2);

            let element = document.createElement("p");
            let texto = document.createTextNode("Hola mundo, estoy creando contenido de forma dinámica");
            element.appendChild(texto);
            document.body.appendChild(element);

            let seccionbonita = document.querySelector(".bonita");
            let seccionporid = document.querySelector("#seccion2");
            let parrafosBonitos = document.querySelectorAll(".parrafoBonito");
            console.log(seccionbonita);
            console.log(seccionporid);
            console.log(parrafosBonitos);
        </script>
    </body>
</html>