import { dbPromise } from "./db";

export const getviaCepDB = async (cep) => {
    const db = await dbPromise;
    return db.get("ceps", cep);
};

export const saveviaCepDB = async (cepData) => {
    const db = await dbPromise;
    return db.put ("ceps", cepData, cepData.cep);
};