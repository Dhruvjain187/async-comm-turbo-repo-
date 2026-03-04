import * as amqp from 'amqplib'

async function publish(){
    const connection=await amqp.connect(
        'amqp://admin:admin@localhost:5672'
    )

    const channel=await connection.createChannel();

    await channel.assertExchange('main.exchange','direct',{
        durable:true
    })

    // const msg={
    //     url:'https://www.rabbitmq.com',
    //     id:Math.floor(Math.random()*1000),
    //     createdAt:new Date().toISOString()
    // }

    const msg = {
        id: Math.floor(Math.random() * 1000),
        title: "Explain RabbitMQ architecture in simple terms",
        createdAt: new Date().toISOString()
    }

    channel.publish(
        'main.exchange',
        'main',
        Buffer.from(JSON.stringify(msg)),
        {persistent:true}
    )

    console.log('Message published:',msg)

    await channel.close()
    await connection.close()
}

publish()