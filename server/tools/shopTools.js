const {tools} = require ('@llangchain/core/tools');
const {z} = require('zod');
async function checkOrderStatusFunction(orderId) {

    try{
        const db=getDB();
        const order = await db.collection('orders').findOne({orderId});

        if (!order){
            return ( `No order found with id ${orderId}`);
        }
        const itemlist = order.items.map(item => `${item.quantity} x ${item.name}`)
        .join(', ');
        return  `Order ${order.orderId} contains: ${itemlist}.` + `Current status in ${order.status}`;
    }
    catch (err){
        return `Could not look up order status for ${orderId}. Error: ${err.message}`;
    }

    }
    const CheckorderStatusTool = tools(checkorderstatusFunction, {
            name: 'checkOrderStatus',
            description: 'Look up the status of a customer order by its oreder id . '+ ' Use this when the customer asks where their order is .',
            schema: z.object({
                orderId: z.string().describe('The order id to look up ,for example ORD-1001.'),
            })
        });

module.exports = {CheckOrderStatusTool};