// cria uma tabela chamada "ceps" se não existir

import { openDB } from "idb";

export const dbPromise = openDB("viaCep-db", 1, {
    upgrade(db) {
        if (!db.objectStoreNames.contains("ceps")) {
            db.createObjectStore("ceps", { keyPath: "cep"});
        }
    },
});