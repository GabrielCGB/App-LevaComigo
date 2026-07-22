import React from "react";
import{ Route,BrowserRouter, Routes } from "react-router-dom";
import Registro from "./app/index";
import Informacoes from "./app/page2";

// componente principal do app que define as rotas
function App(){



    return(

        <BrowserRouter>

        <Routes>

            {/* rota da página inicial */}
            <Route path="/" element={<Registro/>}/>

            {/* rota da página de informações, que carrega o componente Informacoes */}
            <Route path="/informacoes/:id" element={<Informacoes/>}/>

        </Routes>

        </BrowserRouter>

    )

};

export default App;