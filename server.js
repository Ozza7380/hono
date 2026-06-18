//server js
import { Hono } from "hono"
import { serve } from "@hono/node-server";

const app = new Hono();

//rute utama (/) menyajikan html sederhana
app.get("/", (c) => {
    return c.html(`
        <h1>Sample Doc API</h1>
        <p>Rute yang tersedia:</p>
        <ul>
         <li><a href="/text">/text</a> - menampilkan text biasa</li>
         <li><a href="/json">/json</a> - menampilkan output JSON
        </ul>`);
});

//rute untuk teks
app.get("/text", (c) => c.text("ini adalah Raihan"));

//rute untuk json
app.get("/json", (c) => c.json({data: "Ini adalah respons JSON", status: "ok"}));

//routing

app.get("/hello/:name", (c) => {
    const name = c.req.param("name");
    return c.text(`Hello ${name}!`);
});

app.post("/data", async (c) => {
    const body = await c.req.json();
    return c.json({ received: body },201); 
});
serve(app, (info) => {
    console.log(`Server berjalan di http://localhost:${info.port}`);
})