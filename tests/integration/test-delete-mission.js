import { BASE_URL, PORT } from "./env.js";

const id = 6; 
const url = `${BASE_URL}/missions/${id}`;

async function testDeleteMission() {
    try {
        const response = await fetch(url, {
            method: 'DELETE'
        });

        const result = await response.json();
        console.log('Status:', response.status);
        console.log('Resposta:', result);
    } catch (error) {
        console.error('Erro:', error);
    }
}

testDeleteMission();