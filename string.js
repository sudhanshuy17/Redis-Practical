const client = require("./client");

async function init() {
    await client.set('msg:3', 'Hi this is coming from node.js')
    const result = await client.get("car:3")
    const msg = await client.get("msg:3")
    console.log(`Result is ${result}`)

    console.log(msg)
}

init()